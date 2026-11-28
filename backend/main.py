from contextlib import asynccontextmanager
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import os
from pathlib import Path
import re
import secrets
import smtplib
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, File, HTTPException, Request, UploadFile, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

# Load environment variables BEFORE importing auth/storage
load_dotenv(Path(__file__).parent / ".env")

from auth import (  # noqa: E402
    ADMIN_ENABLED,
    create_access_token,
    require_admin,
    revoke_all_tokens,
    startup_warnings,
    verify_credentials,
)
from ratelimit import RateLimiter, client_ip  # noqa: E402
from storage import (  # noqa: E402
    add_item,
    delete_item,
    list_section,
    load_portfolio_data,
    load_smtp_config,
    reset_portfolio_data,
    sanitize_smtp_config,
    save_smtp_config,
    update_item,
)

DEBUG = os.getenv("DEBUG", "false").strip().lower() in {"1", "true", "yes", "on"}


@asynccontextmanager
async def lifespan(_: FastAPI):
    for warning in startup_warnings():
        print(f"[config] WARNING: {warning}")
    yield


# Interactive API docs enumerate every admin route; keep them off in production.
app = FastAPI(
    title="Personal Website & Portfolio Admin API",
    version="2.1.0",
    docs_url="/docs" if DEBUG else None,
    redoc_url="/redoc" if DEBUG else None,
    openapi_url="/openapi.json" if DEBUG else None,
    lifespan=lifespan,
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Handle validation errors and return detailed error messages."""
    errors = []
    for error in exc.errors():
        field = ".".join(str(loc) for loc in error["loc"])
        errors.append(
            {
                "field": field,
                "message": error["msg"],
                "type": error["type"],
            }
        )
    return JSONResponse(
        status_code=422,
        content={"detail": "Validation error", "errors": errors},
    )


# ---------------------------------------------------------------------------
# CORS — driven entirely by configuration; localhost only when DEBUG is on.
# ---------------------------------------------------------------------------
configured_origins = [
    origin.strip().rstrip("/")
    for origin in os.getenv("ALLOWED_ORIGINS", os.getenv("FRONTEND_URL", "")).split(",")
    if origin.strip()
]

dev_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

allowed_origins = list(dict.fromkeys(configured_origins + (dev_origins if DEBUG else [])))

if allowed_origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
        max_age=600,
    )


@app.middleware("http")
async def security_headers(request: Request, call_next):
    """Defence-in-depth headers in case the reverse proxy does not set them."""
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    # Admin responses must never be cached by a proxy or browser.
    if request.url.path.startswith("/api/admin") or request.url.path.startswith("/api/auth"):
        response.headers["Cache-Control"] = "no-store"
    return response


# ---------------------------------------------------------------------------
# Rate limiters
# ---------------------------------------------------------------------------
login_limiter = RateLimiter(
    max_events=5,
    window_seconds=15 * 60,
    block_seconds=15 * 60,
    message="Too many failed sign-in attempts. Try again in 15 minutes.",
)
contact_limiter = RateLimiter(
    max_events=5,
    window_seconds=60 * 60,
    message="You have sent several messages already. Please try again later.",
)
smtp_test_limiter = RateLimiter(
    max_events=5,
    window_seconds=60 * 60,
    message="Too many test emails. Please wait before sending another.",
)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
# ---------------------------------------------------------------------------
# Image uploads
# ---------------------------------------------------------------------------
UPLOAD_DIR = Path(__file__).parent / "data" / "uploads"
MAX_UPLOAD_BYTES = 5 * 1024 * 1024  # 5 MB

# Content type is attacker-controlled, so the real format is determined from
# the file's magic bytes and the extension is derived from that, never from the
# submitted filename.
_IMAGE_SIGNATURES = (
    (b"\x89PNG\r\n\x1a\n", "png", "image/png"),
    (b"\xff\xd8\xff", "jpg", "image/jpeg"),
    (b"GIF87a", "gif", "image/gif"),
    (b"GIF89a", "gif", "image/gif"),
)


def _detect_image(data: bytes):
    """Return (extension, media_type) for a recognised image, else None.

    Python 3.13 removed imghdr, so the signatures are checked directly.
    """
    for signature, ext, media_type in _IMAGE_SIGNATURES:
        if data.startswith(signature):
            return ext, media_type
    # WEBP: "RIFF" .... "WEBP"
    if len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp", "image/webp"
    return None


def _sanitize_header_value(value: str, max_length: int = 150) -> str:
    """Strip CR/LF so user input cannot inject additional SMTP headers."""
    cleaned = value.replace("\r", " ").replace("\n", " ").strip()
    cleaned = " ".join(cleaned.split())
    if len(cleaned) > max_length:
        cleaned = cleaned[: max_length - 1].rstrip() + "…"
    return cleaned


# ---------------------------------------------------------------------------
# Pydantic Schemas
# ---------------------------------------------------------------------------
class LoginRequest(BaseModel):
    username: str = Field(..., min_length=1, max_length=150)
    password: str = Field(..., min_length=1, max_length=512)


class ContactForm(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    email: EmailStr
    company: Optional[str] = Field(None, max_length=150)
    projectType: str = Field(..., min_length=1, max_length=80)
    budget: Optional[str] = Field(None, max_length=80)
    timeline: Optional[str] = Field(None, max_length=80)
    message: str = Field(..., min_length=1, max_length=5000)

    @field_validator("company", "budget", "timeline", mode="before")
    @classmethod
    def empty_str_to_none(cls, v):
        if v == "":
            return None
        return v

    model_config = ConfigDict(populate_by_name=True)


class EmailResponse(BaseModel):
    success: bool
    message: str


class ExperienceProjectItem(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    impact: str = Field("", max_length=200)
    description: str = Field("", max_length=1000)


class WorkExperienceInput(BaseModel):
    period: str = Field(..., min_length=1, max_length=100)
    role: str = Field(..., min_length=1, max_length=200)
    company: str = Field(..., min_length=1, max_length=200)
    companyLogo: str = Field("", max_length=500)
    companyLogoAlt: str = Field("", max_length=300)
    location: str = Field("", max_length=200)
    type: str = Field("Full-time", max_length=100)
    description: str = Field("", max_length=2000)
    achievements: List[str] = Field(default_factory=list, max_length=40)
    technologies: List[str] = Field(default_factory=list, max_length=60)
    icon: str = Field("Briefcase", max_length=60)
    badgeBgClass: str = Field("bg-primary", max_length=60)
    industries: List[str] = Field(default_factory=lambda: ["enterprise"], max_length=20)
    techGroups: List[str] = Field(default_factory=lambda: ["backend"], max_length=20)
    impactLevels: List[str] = Field(default_factory=lambda: ["medium"], max_length=20)
    projects: List[ExperienceProjectItem] = Field(default_factory=list, max_length=20)


class EducationInput(BaseModel):
    degree: str = Field(..., min_length=1, max_length=200)
    institution: str = Field(..., min_length=1, max_length=200)
    location: str = Field("", max_length=200)
    period: str = Field(..., min_length=1, max_length=100)
    description: str = Field("", max_length=2000)
    coursework: List[str] = Field(default_factory=list, max_length=40)
    highlights: List[str] = Field(default_factory=list, max_length=40)
    logo: str = Field("", max_length=500)
    logoAlt: str = Field("", max_length=300)


class CertificateInput(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    issuer: str = Field(..., min_length=1, max_length=200)
    type: str = Field("Certification", max_length=100)
    icon: str = Field("Award", max_length=60)
    description: str = Field("", max_length=2000)
    skills: List[str] = Field(default_factory=list, max_length=40)


class RecommendationInput(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    initials: str = Field("", max_length=10)
    role: str = Field(..., min_length=1, max_length=300)
    relationship: str = Field("", max_length=300)
    date: str = Field("", max_length=100)
    paragraphs: List[str] = Field(..., min_length=1, max_length=20)


class ProjectMetricItem(BaseModel):
    value: str = Field("", max_length=60)
    label: str = Field("", max_length=120)


class ProjectInput(BaseModel):
    slug: str = Field(..., min_length=1, max_length=80)
    title: str = Field(..., min_length=1, max_length=200)
    category: str = Field("Backend", max_length=80)
    type: str = Field("Backend API", max_length=80)
    status: str = Field("Live", max_length=40)
    image: str = Field("", max_length=600)
    imageAlt: str = Field("", max_length=300)
    description: str = Field("", max_length=1200)
    fullDescription: str = Field("", max_length=8000)
    technologies: List[str] = Field(default_factory=list, max_length=40)
    demoUrl: Optional[str] = Field(None, max_length=600)
    githubUrl: Optional[str] = Field(None, max_length=600)
    metrics: List[ProjectMetricItem] = Field(default_factory=list, max_length=12)
    features: List[str] = Field(default_factory=list, max_length=30)
    businessImpact: str = Field("", max_length=4000)

    @field_validator("slug")
    @classmethod
    def slugify(cls, v: str) -> str:
        cleaned = re.sub(r"[^a-z0-9-]+", "-", v.strip().lower()).strip("-")
        if not cleaned:
            raise ValueError("Slug must contain at least one letter or number.")
        return cleaned

    @field_validator("demoUrl", "githubUrl", mode="before")
    @classmethod
    def empty_to_none(cls, v):
        if v in ("", None):
            return None
        return v

    @field_validator("demoUrl", "githubUrl")
    @classmethod
    def must_be_http(cls, v):
        # A bare host or a javascript: URL must never reach an href.
        if v is not None and not v.startswith(("http://", "https://")):
            raise ValueError("Links must start with http:// or https://")
        return v


class SiteProfileInput(BaseModel):
    fullName: str = Field(..., min_length=1, max_length=120)
    headline: str = Field("", max_length=200)
    tagline: str = Field("", max_length=300)
    profileImage: str = Field("", max_length=600)
    profileImageAlt: str = Field("", max_length=300)

    @field_validator("profileImage")
    @classmethod
    def safe_image_ref(cls, v: str) -> str:
        v = (v or "").strip()
        if not v:
            return v
        # Allow an absolute https URL or a path produced by our own uploader.
        if v.startswith("/api/uploads/") or v.startswith("https://"):
            return v
        raise ValueError(
            "Image must be an https:// URL or an uploaded file path (/api/uploads/...)."
        )


class SmtpConfigInput(BaseModel):
    smtp_server: str = Field(..., min_length=1, max_length=255)
    smtp_port: int = Field(587, ge=1, le=65535)
    smtp_username: str = Field("", max_length=255)
    smtp_password: Optional[str] = Field(None, max_length=512)
    to_email: str = Field("", max_length=255)
    use_tls: bool = True


class SmtpTestRequest(BaseModel):
    recipient: Optional[EmailStr] = None


# Resume file path
RESUME_PATH = Path(__file__).parent / "resume" / "resume.pdf"


def _send_email_via_smtp(
    subject: str,
    body: str,
    reply_to: Optional[str] = None,
    recipient_override: Optional[str] = None,
) -> None:
    cfg = load_smtp_config()
    smtp_server = cfg.get("smtp_server", "")
    smtp_port = int(cfg.get("smtp_port", 587))
    smtp_username = cfg.get("smtp_username", "")
    smtp_password = cfg.get("smtp_password", "")
    configured_to = cfg.get("to_email") or smtp_username
    use_tls = bool(cfg.get("use_tls", True))

    # Only ever deliver to the configured owner address. Without this, the admin
    # "test email" endpoint is an open relay that can send mail from your domain
    # to arbitrary third parties.
    to_email = configured_to
    if recipient_override:
        if recipient_override.strip().lower() != str(configured_to).strip().lower():
            raise HTTPException(
                status_code=400,
                detail=(
                    "Test emails can only be sent to the configured recipient address "
                    f"({configured_to}). Change 'to_email' first if you need a different one."
                ),
            )
        to_email = recipient_override

    if not smtp_server or not smtp_username or not smtp_password or not to_email:
        raise HTTPException(
            status_code=500,
            detail="SMTP is not configured yet. Sign in to /admin → SMTP Configuration to set SMTP credentials.",
        )

    msg = MIMEMultipart()
    msg["From"] = smtp_username
    msg["To"] = to_email
    if reply_to:
        msg["Reply-To"] = _sanitize_header_value(reply_to, 320)
    msg["Subject"] = _sanitize_header_value(subject, 200)
    msg.attach(MIMEText(body, "plain", "utf-8"))

    try:
        if smtp_port == 465 and not use_tls:
            with smtplib.SMTP_SSL(smtp_server, smtp_port, timeout=15) as server:
                server.login(smtp_username, smtp_password)
                server.send_message(msg)
        else:
            with smtplib.SMTP(smtp_server, smtp_port, timeout=15) as server:
                if use_tls:
                    server.starttls()
                server.login(smtp_username, smtp_password)
                server.send_message(msg)
    except smtplib.SMTPException as exc:
        # Do not echo the raw SMTP error to the public contact form; it can leak
        # the server hostname and the authenticated username.
        print(f"[smtp] send failed: {exc}")
        raise HTTPException(status_code=502, detail="Could not send the message right now.") from exc
    except Exception as exc:
        print(f"[smtp] send failed: {exc}")
        raise HTTPException(status_code=502, detail="Could not send the message right now.") from exc


# ---------------------------------------------------------------------------
# Health & Public Endpoints
# ---------------------------------------------------------------------------
@app.get("/")
async def root():
    return {"message": "Personal Website & Portfolio Admin API", "version": "2.1.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.get("/api/portfolio")
async def get_public_portfolio():
    """Public endpoint returning all editable portfolio sections."""
    return load_portfolio_data()


@app.post("/api/contact", response_model=EmailResponse)
async def send_contact_email(contact: ContactForm, request: Request):
    """Send email from contact form submission using live SMTP config."""
    contact_limiter.check(client_ip(request))

    body = f"""
New contact form submission received:

Name: {contact.name}
Email: {contact.email}
Company: {contact.company or 'Not provided'}
Project Type: {contact.projectType}
Budget: {contact.budget or 'Not provided'}
Timeline: {contact.timeline or 'Not provided'}

Message:
{contact.message}

---
This email was sent from your personal website contact form.
"""
    _send_email_via_smtp(
        subject=f"New Contact Form Submission from {_sanitize_header_value(contact.name)}",
        body=body,
        reply_to=str(contact.email),
    )
    return EmailResponse(success=True, message="Email sent successfully")


@app.get("/api/resume/download")
async def download_resume():
    """Download resume PDF file."""
    abs_path = RESUME_PATH.resolve()
    if not abs_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Resume file not found. Please add resume.pdf to backend/resume/.",
        )
    return FileResponse(
        path=str(abs_path),
        filename="Abraham_Asrat_Resume.pdf",
        media_type="application/pdf",
    )


# ---------------------------------------------------------------------------
# Authentication Endpoints
# ---------------------------------------------------------------------------
@app.post("/api/auth/login")
async def admin_login(payload: LoginRequest, request: Request):
    if not ADMIN_ENABLED:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Admin API is not configured on this deployment.",
        )

    ip = client_ip(request)
    login_limiter.check(ip)

    if not verify_credentials(payload.username, payload.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password.",
        )

    login_limiter.reset(ip)
    return create_access_token(payload.username.strip())


@app.get("/api/auth/me")
async def admin_me(admin_user: str = Depends(require_admin)):
    return {"authenticated": True, "username": admin_user}


@app.post("/api/auth/logout")
async def admin_logout(_: str = Depends(require_admin)):
    """Invalidate every issued admin token server-side."""
    revoke_all_tokens()
    return {"success": True, "message": "All admin sessions have been signed out."}


# ---------------------------------------------------------------------------
# Protected Admin CRUD: Work Experience
# ---------------------------------------------------------------------------
@app.get("/api/admin/work-experience")
async def admin_list_experience(_: str = Depends(require_admin)):
    return list_section("work_experiences")


@app.post("/api/admin/work-experience", status_code=201)
async def admin_add_experience(payload: WorkExperienceInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    if not data["companyLogoAlt"]:
        data["companyLogoAlt"] = f"{data['company']} logo"
    return add_item("work_experiences", data, prepend=True)


@app.put("/api/admin/work-experience/{item_id}")
async def admin_update_experience(item_id: int, payload: WorkExperienceInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    if not data["companyLogoAlt"]:
        data["companyLogoAlt"] = f"{data['company']} logo"
    updated = update_item("work_experiences", item_id, data)
    if updated is None:
        raise HTTPException(status_code=404, detail="Work experience entry not found.")
    return updated


@app.delete("/api/admin/work-experience/{item_id}")
async def admin_delete_experience(item_id: int, _: str = Depends(require_admin)):
    if not delete_item("work_experiences", item_id):
        raise HTTPException(status_code=404, detail="Work experience entry not found.")
    return {"deleted": True, "id": item_id}


# ---------------------------------------------------------------------------
# Protected Admin CRUD: Education / Schools
# ---------------------------------------------------------------------------
@app.get("/api/admin/education")
async def admin_list_education(_: str = Depends(require_admin)):
    return list_section("education")


@app.post("/api/admin/education", status_code=201)
async def admin_add_education(payload: EducationInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    if not data["logoAlt"]:
        data["logoAlt"] = f"{data['institution']} logo"
    return add_item("education", data, prepend=True)


@app.put("/api/admin/education/{item_id}")
async def admin_update_education(item_id: int, payload: EducationInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    if not data["logoAlt"]:
        data["logoAlt"] = f"{data['institution']} logo"
    updated = update_item("education", item_id, data)
    if updated is None:
        raise HTTPException(status_code=404, detail="Education entry not found.")
    return updated


@app.delete("/api/admin/education/{item_id}")
async def admin_delete_education(item_id: int, _: str = Depends(require_admin)):
    if not delete_item("education", item_id):
        raise HTTPException(status_code=404, detail="Education entry not found.")
    return {"deleted": True, "id": item_id}


# ---------------------------------------------------------------------------
# Protected Admin CRUD: Certificates & Community
# ---------------------------------------------------------------------------
@app.get("/api/admin/certificates")
async def admin_list_certificates(_: str = Depends(require_admin)):
    return list_section("certificates")


@app.post("/api/admin/certificates", status_code=201)
async def admin_add_certificate(payload: CertificateInput, _: str = Depends(require_admin)):
    return add_item("certificates", payload.model_dump(), prepend=True)


@app.put("/api/admin/certificates/{item_id}")
async def admin_update_certificate(item_id: int, payload: CertificateInput, _: str = Depends(require_admin)):
    updated = update_item("certificates", item_id, payload.model_dump())
    if updated is None:
        raise HTTPException(status_code=404, detail="Certificate entry not found.")
    return updated


@app.delete("/api/admin/certificates/{item_id}")
async def admin_delete_certificate(item_id: int, _: str = Depends(require_admin)):
    if not delete_item("certificates", item_id):
        raise HTTPException(status_code=404, detail="Certificate entry not found.")
    return {"deleted": True, "id": item_id}


# ---------------------------------------------------------------------------
# Protected Admin CRUD: Recommendations
# ---------------------------------------------------------------------------
def _compute_initials(name: str, supplied: str) -> str:
    if supplied.strip():
        return supplied.strip().upper()[:3]
    parts = [p[0].upper() for p in name.split() if p]
    return "".join(parts[:2]) or "RC"


@app.get("/api/admin/recommendations")
async def admin_list_recommendations(_: str = Depends(require_admin)):
    return list_section("recommendations")


@app.post("/api/admin/recommendations", status_code=201)
async def admin_add_recommendation(payload: RecommendationInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    data["initials"] = _compute_initials(data["name"], data.get("initials", ""))
    data["paragraphs"] = [p.strip() for p in data["paragraphs"] if p.strip()]
    if not data["paragraphs"]:
        raise HTTPException(status_code=422, detail="At least one recommendation paragraph is required.")
    return add_item("recommendations", data, prepend=True)


@app.put("/api/admin/recommendations/{item_id}")
async def admin_update_recommendation(item_id: int, payload: RecommendationInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    data["initials"] = _compute_initials(data["name"], data.get("initials", ""))
    data["paragraphs"] = [p.strip() for p in data["paragraphs"] if p.strip()]
    if not data["paragraphs"]:
        raise HTTPException(status_code=422, detail="At least one recommendation paragraph is required.")
    updated = update_item("recommendations", item_id, data)
    if updated is None:
        raise HTTPException(status_code=404, detail="Recommendation entry not found.")
    return updated


@app.delete("/api/admin/recommendations/{item_id}")
async def admin_delete_recommendation(item_id: int, _: str = Depends(require_admin)):
    if not delete_item("recommendations", item_id):
        raise HTTPException(status_code=404, detail="Recommendation entry not found.")
    return {"deleted": True, "id": item_id}


# ---------------------------------------------------------------------------
# Protected Admin: SMTP Configuration & Test Email
# ---------------------------------------------------------------------------
@app.get("/api/admin/smtp")
async def admin_get_smtp(_: str = Depends(require_admin)):
    return sanitize_smtp_config(load_smtp_config())


@app.put("/api/admin/smtp")
async def admin_update_smtp(payload: SmtpConfigInput, _: str = Depends(require_admin)):
    try:
        saved = save_smtp_config(payload.model_dump())
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return {
        "success": True,
        "message": "SMTP configuration saved.",
        "config": sanitize_smtp_config(saved),
    }


@app.post("/api/admin/smtp/test")
async def admin_test_smtp(
    payload: SmtpTestRequest,
    request: Request,
    admin_user: str = Depends(require_admin),
):
    smtp_test_limiter.check(client_ip(request))
    _send_email_via_smtp(
        subject="Portfolio SMTP Test Email",
        body=(
            "Hello,\n\nThis is a test email triggered from your Personal Website Admin panel "
            f"by '{_sanitize_header_value(admin_user, 80)}'.\n"
            "Your SMTP configuration is working properly!"
        ),
        recipient_override=payload.recipient,
    )
    return {"success": True, "message": "Test email sent successfully!"}


# ---------------------------------------------------------------------------
# Protected Admin CRUD: Projects
# ---------------------------------------------------------------------------
def _assert_unique_slug(slug: str, current_id: Optional[int] = None) -> None:
    for item in list_section("projects"):
        if item.get("slug") == slug and item.get("id") != current_id:
            raise HTTPException(
                status_code=409,
                detail=f"Another project already uses the slug '{slug}'.",
            )


@app.get("/api/admin/projects")
async def admin_list_projects(_: str = Depends(require_admin)):
    return list_section("projects")


@app.post("/api/admin/projects", status_code=201)
async def admin_add_project(payload: ProjectInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    _assert_unique_slug(data["slug"])
    if not data["imageAlt"]:
        data["imageAlt"] = data["title"]
    return add_item("projects", data, prepend=True)


@app.put("/api/admin/projects/{item_id}")
async def admin_update_project(item_id: int, payload: ProjectInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    _assert_unique_slug(data["slug"], current_id=item_id)
    if not data["imageAlt"]:
        data["imageAlt"] = data["title"]
    updated = update_item("projects", item_id, data)
    if updated is None:
        raise HTTPException(status_code=404, detail="Project not found.")
    return updated


@app.delete("/api/admin/projects/{item_id}")
async def admin_delete_project(item_id: int, _: str = Depends(require_admin)):
    if not delete_item("projects", item_id):
        raise HTTPException(status_code=404, detail="Project not found.")
    return {"deleted": True, "id": item_id}


# ---------------------------------------------------------------------------
# Protected Admin: Site Profile (single record)
# ---------------------------------------------------------------------------
@app.get("/api/admin/profile")
async def admin_get_profile(_: str = Depends(require_admin)):
    items = list_section("site_profile")
    return items[0] if items else {}


@app.put("/api/admin/profile")
async def admin_update_profile(payload: SiteProfileInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    items = list_section("site_profile")
    if items:
        updated = update_item("site_profile", items[0]["id"], data)
        if updated is not None:
            return updated
    return add_item("site_profile", data, prepend=False)


# ---------------------------------------------------------------------------
# Protected Admin: Image upload
# ---------------------------------------------------------------------------
@app.post("/api/admin/upload", status_code=201)
async def admin_upload_image(
    file: UploadFile = File(...),
    _: str = Depends(require_admin),
):
    raw = await file.read(MAX_UPLOAD_BYTES + 1)
    if len(raw) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="Image must be 5 MB or smaller.")
    if not raw:
        raise HTTPException(status_code=400, detail="Empty file.")

    detected = _detect_image(raw)
    if detected is None:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file. Upload a PNG, JPEG, GIF or WebP image.",
        )
    ext, media_type = detected

    # The stored name is generated, so a crafted filename cannot traverse out
    # of the upload directory or pick its own extension.
    name = f"{secrets.token_hex(16)}.{ext}"
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    target = UPLOAD_DIR / name
    target.write_bytes(raw)
    os.chmod(target, 0o644)

    return {"url": f"/api/uploads/{name}", "media_type": media_type, "bytes": len(raw)}


@app.get("/api/uploads/{filename}")
async def serve_upload(filename: str):
    """Serve an uploaded image. Public: these are site assets."""
    # Only names this service generated can match, which rules out traversal.
    if not re.fullmatch(r"[0-9a-f]{32}\.(png|jpg|gif|webp)", filename):
        raise HTTPException(status_code=404, detail="Not found.")

    path = (UPLOAD_DIR / filename).resolve()
    if not path.is_file() or UPLOAD_DIR.resolve() not in path.parents:
        raise HTTPException(status_code=404, detail="Not found.")

    media_types = {
        "png": "image/png",
        "jpg": "image/jpeg",
        "gif": "image/gif",
        "webp": "image/webp",
    }
    return FileResponse(
        path=str(path),
        media_type=media_types[filename.rsplit(".", 1)[1]],
        headers={
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
        },
    )


@app.post("/api/admin/reset")
async def admin_reset_defaults(_: str = Depends(require_admin)):
    return reset_portfolio_data()


if __name__ == "__main__":
    import uvicorn

    # Bind to loopback by default: the reverse proxy (Caddy) is the only thing
    # that should be able to reach this process directly.
    uvicorn.run(
        app,
        host=os.getenv("BIND_HOST", "127.0.0.1"),
        port=int(os.getenv("PORT", "8000")),
        proxy_headers=True,
        forwarded_allow_ips=os.getenv("FORWARDED_ALLOW_IPS", "127.0.0.1"),
    )
