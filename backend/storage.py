import copy
import json
import os
import threading
from pathlib import Path
from typing import Any, Dict, List, Optional

from defaults import DEFAULT_PORTFOLIO_DATA

DATA_DIR = Path(__file__).parent / "data"
PORTFOLIO_FILE = DATA_DIR / "portfolio_data.json"
SMTP_FILE = DATA_DIR / "smtp_config.json"

_lock = threading.RLock()


def _ensure_data_dir() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)


def _atomic_write_json(path: Path, payload: Any, secret: bool = False) -> None:
    _ensure_data_dir()
    tmp_path = path.with_suffix(".tmp")
    with tmp_path.open("w", encoding="utf-8") as fh:
        json.dump(payload, fh, indent=2, ensure_ascii=False)
    if secret:
        # Contains SMTP credentials — owner read/write only.
        os.chmod(tmp_path, 0o600)
    tmp_path.replace(path)


def load_portfolio_data() -> Dict[str, List[Dict[str, Any]]]:
    with _lock:
        if not PORTFOLIO_FILE.exists():
            seeded = copy.deepcopy(DEFAULT_PORTFOLIO_DATA)
            _atomic_write_json(PORTFOLIO_FILE, seeded)
            return seeded

        try:
            with PORTFOLIO_FILE.open("r", encoding="utf-8") as fh:
                data = json.load(fh)
        except Exception:
            data = copy.deepcopy(DEFAULT_PORTFOLIO_DATA)

        # Guarantee all expected keys exist
        changed = False
        for key, default_items in DEFAULT_PORTFOLIO_DATA.items():
            if key not in data or not isinstance(data[key], list):
                data[key] = copy.deepcopy(default_items)
                changed = True
        if changed:
            _atomic_write_json(PORTFOLIO_FILE, data)
        return data


def save_portfolio_data(data: Dict[str, List[Dict[str, Any]]]) -> None:
    with _lock:
        _atomic_write_json(PORTFOLIO_FILE, data)


def reset_portfolio_data() -> Dict[str, List[Dict[str, Any]]]:
    with _lock:
        seeded = copy.deepcopy(DEFAULT_PORTFOLIO_DATA)
        _atomic_write_json(PORTFOLIO_FILE, seeded)
        return seeded


def _next_id(items: List[Dict[str, Any]]) -> int:
    max_id = 0
    for item in items:
        try:
            max_id = max(max_id, int(item.get("id", 0)))
        except (TypeError, ValueError):
            continue
    return max_id + 1


def list_section(section: str) -> List[Dict[str, Any]]:
    data = load_portfolio_data()
    return data.get(section, [])


def add_item(section: str, item: Dict[str, Any], prepend: bool = True) -> Dict[str, Any]:
    with _lock:
        data = load_portfolio_data()
        items = data.setdefault(section, [])
        new_item = dict(item)
        new_item["id"] = _next_id(items)
        if prepend:
            items.insert(0, new_item)
        else:
            items.append(new_item)
        save_portfolio_data(data)
        return new_item


def update_item(section: str, item_id: int, updates: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    with _lock:
        data = load_portfolio_data()
        items = data.get(section, [])
        for idx, existing in enumerate(items):
            if int(existing.get("id", -1)) == item_id:
                updated = dict(updates)
                updated["id"] = item_id
                items[idx] = updated
                save_portfolio_data(data)
                return updated
        return None


def delete_item(section: str, item_id: int) -> bool:
    with _lock:
        data = load_portfolio_data()
        items = data.get(section, [])
        new_items = [item for item in items if int(item.get("id", -1)) != item_id]
        if len(new_items) == len(items):
            return False
        data[section] = new_items
        save_portfolio_data(data)
        return True


# ---------------------------------------------------------------------------
# SMTP Configuration Store (stored in backend/data/smtp_config.json, gitignored)
# ---------------------------------------------------------------------------
def load_smtp_config() -> Dict[str, Any]:
    with _lock:
        env_defaults = {
            "smtp_server": os.getenv("SMTP_SERVER", "smtp.gmail.com"),
            "smtp_port": int(os.getenv("SMTP_PORT", "587")),
            "smtp_username": os.getenv("SMTP_USERNAME", ""),
            "smtp_password": os.getenv("SMTP_PASSWORD", ""),
            "to_email": os.getenv("TO_EMAIL", os.getenv("SMTP_USERNAME", "")),
            "use_tls": os.getenv("SMTP_USE_TLS", "true").lower() != "false",
        }
        if not SMTP_FILE.exists():
            return env_defaults
        try:
            with SMTP_FILE.open("r", encoding="utf-8") as fh:
                saved = json.load(fh)
            merged = {**env_defaults, **saved}
            merged["smtp_port"] = int(merged.get("smtp_port", 587))
            return merged
        except Exception:
            return env_defaults


def save_smtp_config(updates: Dict[str, Any]) -> Dict[str, Any]:
    with _lock:
        current = load_smtp_config()
        new_password = updates.get("smtp_password")
        has_new_password = new_password is not None and new_password != ""

        next_server = (updates.get("smtp_server") or current["smtp_server"]).strip()
        next_port = int(updates.get("smtp_port") or current["smtp_port"])
        next_username = (
            updates.get("smtp_username")
            if updates.get("smtp_username") is not None
            else current["smtp_username"]
        ).strip()

        # Retaining the stored password while the destination changes would send
        # the existing credential to a server the operator just nominated. Force
        # the password to be re-entered whenever the destination changes.
        destination_changed = (
            next_server != (current.get("smtp_server") or "").strip()
            or next_port != int(current.get("smtp_port") or 0)
            or next_username != (current.get("smtp_username") or "").strip()
        )
        if destination_changed and current.get("smtp_password") and not has_new_password:
            raise ValueError(
                "Re-enter the SMTP password when changing the server, port or username. "
                "The stored password is never forwarded to a new destination."
            )

        merged = {
            "smtp_server": next_server,
            "smtp_port": next_port,
            "smtp_username": next_username,
            "smtp_password": new_password if has_new_password else current["smtp_password"],
            "to_email": (
                updates.get("to_email")
                if updates.get("to_email") is not None
                else current["to_email"]
            ).strip(),
            "use_tls": bool(updates["use_tls"])
            if "use_tls" in updates and updates["use_tls"] is not None
            else current["use_tls"],
        }
        _atomic_write_json(SMTP_FILE, merged, secret=True)
        return merged


def sanitize_smtp_config(config: Dict[str, Any]) -> Dict[str, Any]:
    pwd = config.get("smtp_password") or ""
    return {
        "smtp_server": config.get("smtp_server", "smtp.gmail.com"),
        "smtp_port": int(config.get("smtp_port", 587)),
        "smtp_username": config.get("smtp_username", ""),
        "to_email": config.get("to_email", ""),
        "use_tls": bool(config.get("use_tls", True)),
        "has_password": bool(pwd),
        "masked_password": ("•" * min(len(pwd), 12)) if pwd else "",
    }
