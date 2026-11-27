import base64
import hashlib
import hmac
import json
import os
import secrets
import time
from typing import Dict
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

# ---------------------------------------------------------------------------
# Static Admin Credentials (override via backend/.env or environment variables)
# ---------------------------------------------------------------------------
STATIC_ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "abraham")
STATIC_ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "ChangeMe@2026!")

# Signing key for Bearer tokens (override ADMIN_TOKEN_SECRET in production .env)
TOKEN_SECRET = os.getenv(
    "ADMIN_TOKEN_SECRET",
    hashlib.sha256(f"{STATIC_ADMIN_USERNAME}:{STATIC_ADMIN_PASSWORD}:portfolio-admin".encode()).hexdigest(),
)
TOKEN_TTL_SECONDS = int(os.getenv("ADMIN_TOKEN_TTL", str(60 * 60 * 24)))  # 24 hours

bearer_scheme = HTTPBearer(auto_error=False)


def verify_credentials(username: str, password: str) -> bool:
    """Verify submitted username & password using constant-time comparison."""
    user_ok = secrets.compare_digest(username.strip(), STATIC_ADMIN_USERNAME)
    pass_ok = secrets.compare_digest(password, STATIC_ADMIN_PASSWORD)
    return user_ok and pass_ok


def create_access_token(username: str) -> Dict[str, object]:
    """Create an HMAC-SHA256 signed stateless token."""
    now = int(time.time())
    payload = {
        "sub": username,
        "iat": now,
        "exp": now + TOKEN_TTL_SECONDS,
        "jti": secrets.token_hex(8),
    }
    payload_bytes = json.dumps(payload, separators=(",", ":")).encode("utf-8")
    payload_b64 = base64.urlsafe_b64encode(payload_bytes).decode("utf-8").rstrip("=")
    signature = hmac.new(
        TOKEN_SECRET.encode("utf-8"),
        payload_b64.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()
    return {
        "token": f"{payload_b64}.{signature}",
        "username": username,
        "expires_in": TOKEN_TTL_SECONDS,
    }


def decode_access_token(token: str) -> Dict[str, object]:
    """Validate token signature and expiration."""
    try:
        parts = token.split(".")
        if len(parts) != 2:
            raise ValueError("Invalid token format")
        payload_b64, sig = parts
        expected_sig = hmac.new(
            TOKEN_SECRET.encode("utf-8"),
            payload_b64.encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()
        if not hmac.compare_digest(sig, expected_sig):
            raise ValueError("Invalid signature")

        padding = "=" * (-len(payload_b64) % 4)
        payload = json.loads(base64.urlsafe_b64decode(payload_b64 + padding).decode("utf-8"))
        if int(payload.get("exp", 0)) < int(time.time()):
            raise ValueError("Token expired")
        return payload
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired admin session. Please sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc


def require_admin(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
) -> str:
    """FastAPI dependency protecting all admin endpoints."""
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    payload = decode_access_token(credentials.credentials)
    return str(payload.get("sub", STATIC_ADMIN_USERNAME))
