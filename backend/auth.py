"""Admin authentication.

Security properties this module is required to hold:

* There are **no default credentials**. If the deployment does not configure an
  admin user, the admin surface is disabled entirely (fail closed) rather than
  falling back to a password that is published in the repository.
* The token signing secret is **never derived from the password**. Deriving it
  from public inputs would let anyone recompute the key and mint their own
  admin tokens without ever authenticating.
* Passwords are compared in constant time, and are preferably stored as a
  scrypt hash (`ADMIN_PASSWORD_HASH`) rather than in plaintext.
"""

import base64
import hashlib
import hmac
import json
import os
import secrets
import sys
import threading
import time
from typing import Dict, Optional, Tuple

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

# ---------------------------------------------------------------------------
# Credential configuration (no defaults — unset means "admin disabled")
# ---------------------------------------------------------------------------
ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "").strip()
ADMIN_PASSWORD_HASH = os.getenv("ADMIN_PASSWORD_HASH", "").strip()
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "")

MIN_PASSWORD_LENGTH = 12

# Passwords that must never be accepted even if someone sets them, because they
# have appeared in this repository's history and are therefore public.
_BURNED_PASSWORDS = {"ChangeMe@2026!", "changeme", "password", "admin"}

ADMIN_ENABLED = bool(ADMIN_USERNAME) and bool(ADMIN_PASSWORD_HASH or ADMIN_PASSWORD)

_startup_warnings = []

if ADMIN_ENABLED and not ADMIN_PASSWORD_HASH:
    if ADMIN_PASSWORD in _BURNED_PASSWORDS:
        ADMIN_ENABLED = False
        _startup_warnings.append(
            "ADMIN_PASSWORD is set to a value that is public in this repository's "
            "git history. Admin access is DISABLED until you choose a new password."
        )
    elif len(ADMIN_PASSWORD) < MIN_PASSWORD_LENGTH:
        ADMIN_ENABLED = False
        _startup_warnings.append(
            f"ADMIN_PASSWORD is shorter than {MIN_PASSWORD_LENGTH} characters. "
            "Admin access is DISABLED until you set a stronger password."
        )
    else:
        _startup_warnings.append(
            "ADMIN_PASSWORD is stored in plaintext. Prefer ADMIN_PASSWORD_HASH "
            "(generate one with: python auth.py hash)."
        )

if not ADMIN_ENABLED:
    _startup_warnings.append(
        "Admin API is DISABLED: set ADMIN_USERNAME and ADMIN_PASSWORD_HASH in backend/.env "
        "to enable /admin."
    )

# ---------------------------------------------------------------------------
# Token signing secret
# ---------------------------------------------------------------------------
MIN_SECRET_LENGTH = 32
_configured_secret = os.getenv("ADMIN_TOKEN_SECRET", "").strip()

if _configured_secret and len(_configured_secret) >= MIN_SECRET_LENGTH:
    TOKEN_SECRET = _configured_secret
    SECRET_IS_EPHEMERAL = False
else:
    # Random per-process secret. Admin sessions do not survive a restart, which
    # is a safe failure mode; a predictable secret is not.
    TOKEN_SECRET = secrets.token_hex(32)
    SECRET_IS_EPHEMERAL = True
    if _configured_secret:
        _startup_warnings.append(
            f"ADMIN_TOKEN_SECRET is shorter than {MIN_SECRET_LENGTH} characters and was "
            "ignored. Using a random per-process secret; sessions end on restart."
        )
    else:
        _startup_warnings.append(
            "ADMIN_TOKEN_SECRET is not set. Using a random per-process secret; "
            "admin sessions end on every restart."
        )

TOKEN_TTL_SECONDS = int(os.getenv("ADMIN_TOKEN_TTL", str(60 * 60 * 8)))  # 8 hours

bearer_scheme = HTTPBearer(auto_error=False)

# Bumping this epoch invalidates every token issued before it (used by logout).
_token_epoch = int(time.time())
_epoch_lock = threading.Lock()


def startup_warnings() -> list:
    """Configuration problems worth printing once at boot."""
    return list(_startup_warnings)


# ---------------------------------------------------------------------------
# Password hashing (scrypt)
# ---------------------------------------------------------------------------
_SCRYPT_N = 2**14
_SCRYPT_R = 8
_SCRYPT_P = 1
_SCRYPT_DKLEN = 32


def hash_password(password: str, salt: Optional[bytes] = None) -> str:
    """Return a self-describing scrypt hash: scrypt$n$r$p$salt_b64$hash_b64."""
    salt = salt or secrets.token_bytes(16)
    derived = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt,
        n=_SCRYPT_N,
        r=_SCRYPT_R,
        p=_SCRYPT_P,
        dklen=_SCRYPT_DKLEN,
    )
    return "scrypt${}${}${}${}${}".format(
        _SCRYPT_N,
        _SCRYPT_R,
        _SCRYPT_P,
        base64.b64encode(salt).decode("ascii"),
        base64.b64encode(derived).decode("ascii"),
    )


def _verify_password_hash(password: str, encoded: str) -> bool:
    try:
        scheme, n_s, r_s, p_s, salt_b64, hash_b64 = encoded.split("$")
        if scheme != "scrypt":
            return False
        derived = hashlib.scrypt(
            password.encode("utf-8"),
            salt=base64.b64decode(salt_b64),
            n=int(n_s),
            r=int(r_s),
            p=int(p_s),
            dklen=len(base64.b64decode(hash_b64)),
        )
        return hmac.compare_digest(derived, base64.b64decode(hash_b64))
    except Exception:
        return False


def _constant_time_equals(a: str, b: str) -> bool:
    """Constant-time comparison that tolerates non-ASCII input.

    `secrets.compare_digest` raises TypeError on non-ASCII str, which would turn
    a crafted login attempt into a 500. Compare encoded bytes instead.
    """
    return hmac.compare_digest(a.encode("utf-8"), b.encode("utf-8"))


def verify_credentials(username: str, password: str) -> bool:
    """Verify submitted credentials without leaking which half was wrong."""
    if not ADMIN_ENABLED:
        return False

    user_ok = _constant_time_equals(username.strip(), ADMIN_USERNAME)

    if ADMIN_PASSWORD_HASH:
        pass_ok = _verify_password_hash(password, ADMIN_PASSWORD_HASH)
    else:
        pass_ok = _constant_time_equals(password, ADMIN_PASSWORD)

    return user_ok and pass_ok


# ---------------------------------------------------------------------------
# Stateless signed tokens
# ---------------------------------------------------------------------------
def create_access_token(username: str) -> Dict[str, object]:
    """Create an HMAC-SHA256 signed stateless token."""
    now = int(time.time())
    payload = {
        "sub": username,
        "iat": now,
        "exp": now + TOKEN_TTL_SECONDS,
        "epoch": _token_epoch,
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


def revoke_all_tokens() -> None:
    """Invalidate every token issued so far (server-side logout)."""
    global _token_epoch
    with _epoch_lock:
        _token_epoch = int(time.time())


def decode_access_token(token: str) -> Dict[str, object]:
    """Validate token signature, expiry and epoch."""
    try:
        payload_b64, sig = token.split(".")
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
        if int(payload.get("epoch", -1)) < _token_epoch:
            raise ValueError("Token revoked")
        if not _constant_time_equals(str(payload.get("sub", "")), ADMIN_USERNAME):
            raise ValueError("Unknown subject")
        return payload
    except HTTPException:
        raise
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
    if not ADMIN_ENABLED:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Admin API is not configured on this deployment.",
        )
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    payload = decode_access_token(credentials.credentials)
    return str(payload.get("sub", ""))


# ---------------------------------------------------------------------------
# CLI helper: python auth.py hash
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    import getpass

    if len(sys.argv) > 1 and sys.argv[1] == "hash":
        pwd = getpass.getpass("New admin password: ")
        confirm = getpass.getpass("Confirm password: ")
        if pwd != confirm:
            print("Passwords do not match.", file=sys.stderr)
            sys.exit(1)
        if len(pwd) < MIN_PASSWORD_LENGTH:
            print(
                f"Password must be at least {MIN_PASSWORD_LENGTH} characters.",
                file=sys.stderr,
            )
            sys.exit(1)
        if pwd in _BURNED_PASSWORDS:
            print("That password is public in this repo's history. Pick another.", file=sys.stderr)
            sys.exit(1)
        print("\nAdd these lines to backend/.env:\n")
        print(f"ADMIN_PASSWORD_HASH={hash_password(pwd)}")
        print(f"ADMIN_TOKEN_SECRET={secrets.token_hex(32)}")
    else:
        print("Usage: python auth.py hash", file=sys.stderr)
        sys.exit(1)
