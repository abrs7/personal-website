"""Small dependency-free rate limiter and proxy-aware client IP resolution.

Used to throttle admin login attempts and public contact-form submissions so a
single client cannot brute-force credentials or drain the SMTP quota.
"""

import os
import threading
import time
from collections import deque
from typing import Deque, Dict

from fastapi import HTTPException, Request, status

# When the API runs behind Caddy/nginx, request.client.host is always the proxy
# (127.0.0.1), which would merge every visitor into a single bucket. Only trust
# forwarded headers when we know a trusted proxy sets them.
TRUST_PROXY_HEADERS = os.getenv("TRUST_PROXY_HEADERS", "false").strip().lower() in {
    "1",
    "true",
    "yes",
    "on",
}


def client_ip(request: Request) -> str:
    """Best-effort client IP, honouring X-Forwarded-For only behind a trusted proxy."""
    if TRUST_PROXY_HEADERS:
        forwarded = request.headers.get("x-forwarded-for", "")
        if forwarded:
            # Left-most entry is the original client.
            first = forwarded.split(",")[0].strip()
            if first:
                return first
        real_ip = request.headers.get("x-real-ip", "").strip()
        if real_ip:
            return real_ip
    return request.client.host if request.client else "unknown"


class RateLimiter:
    """Fixed-window-with-history limiter: `max_events` per `window_seconds`.

    Exceeding the limit optionally locks the key out for `block_seconds`.
    State is in-process; that is sufficient for a single-worker personal site.
    """

    def __init__(
        self,
        max_events: int,
        window_seconds: float,
        block_seconds: float = 0.0,
        message: str = "Too many requests. Please slow down and try again later.",
    ) -> None:
        self.max_events = max_events
        self.window_seconds = window_seconds
        self.block_seconds = block_seconds
        self.message = message
        self._hits: Dict[str, Deque[float]] = {}
        self._blocked_until: Dict[str, float] = {}
        self._lock = threading.Lock()

    def _prune(self, now: float) -> None:
        """Drop keys with no recent activity so the dicts cannot grow unbounded."""
        if len(self._hits) < 2048:
            return
        cutoff = now - self.window_seconds
        stale = [key for key, hits in self._hits.items() if not hits or hits[-1] < cutoff]
        for key in stale:
            self._hits.pop(key, None)
        expired = [key for key, until in self._blocked_until.items() if until < now]
        for key in expired:
            self._blocked_until.pop(key, None)

    def check(self, key: str) -> None:
        """Record a hit for `key`, raising HTTP 429 once the limit is exceeded."""
        now = time.monotonic()
        with self._lock:
            self._prune(now)

            blocked_until = self._blocked_until.get(key, 0.0)
            if blocked_until > now:
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail=self.message,
                    headers={"Retry-After": str(max(1, int(blocked_until - now)))},
                )

            hits = self._hits.setdefault(key, deque())
            cutoff = now - self.window_seconds
            while hits and hits[0] < cutoff:
                hits.popleft()

            if len(hits) >= self.max_events:
                if self.block_seconds > 0:
                    self._blocked_until[key] = now + self.block_seconds
                    retry_after = int(self.block_seconds)
                else:
                    retry_after = max(1, int(hits[0] + self.window_seconds - now))
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail=self.message,
                    headers={"Retry-After": str(max(1, retry_after))},
                )

            hits.append(now)

    def reset(self, key: str) -> None:
        """Clear recorded hits for a key (called after a successful login)."""
        with self._lock:
            self._hits.pop(key, None)
            self._blocked_until.pop(key, None)
