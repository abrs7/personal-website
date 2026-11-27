from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import os
from pathlib import Path
import smtplib
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

# Load environment variables BEFORE importing auth/storage
load_dotenv(Path(__file__).parent / ".env")

from auth import create_access_token, require_admin, verify_credentials  # noqa: E402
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

app = FastAPI(title="Personal Website & Portfolio Admin API", version="2.0.0")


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


# CORS middleware
default_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://localhost:5174",
    "https://abrs7.github.io",
]
extra_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", os.getenv("FRONTEND_URL", "")).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys(default_origins + extra_origins)),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Pydantic Schemas
# ---------------------------------------------------------------------------
class LoginRequest(BaseModel):
    username: str = Field(..., min_length=1)
    password: str = Field(..., min_length=1)


class ContactForm(BaseModel):
    name: str
    email: EmailStr
    company: Optional[str] = None
    projectType: str
    budget: Optional[str] = None
    timeline: Optional[str] = None
    message: str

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
    name: str = Field(..., min_length=1)
    impact: str = ""
    description: str = ""


class WorkExperienceInput(BaseModel):
    period: str = Field(..., min_length=1)
    role: str = Field(..., min_length=1)
    company: str = Field(..., min_length=1)
    companyLogo: str = "https://images.unsplash.com/photo-1497366216548-37526070297c"
    companyLogoAlt: str = ""
    location: str = ""
    type: str = "Full-time"
    description: str = ""
    achievements: List[str] = Field(default_factory=list)
    technologies: List[str] = Field(default_factory=list)
    icon: str = "Briefcase"
    badgeBgClass: str = "bg-primary"
    industries: List[str] = Field(default_factory=lambda: ["enterprise"])
    techGroups: List[str] = Field(default_factory=lambda: ["backend"])
    impactLevels: List[str] = Field(default_factory=lambda: ["medium"])
    projects: List[ExperienceProjectItem] = Field(default_factory=list)


class EducationInput(BaseModel):
    degree: str = Field(..., min_length=1)
    institution: str = Field(..., min_length=1)
    location: str = ""
    period: str = Field(..., min_length=1)
    description: str = ""
    coursework: List[str] = Field(default_factory=list)
    highlights: List[str] = Field(default_factory=list)
    logo: str = "https://res.cloudinary.com/dril6qcv0/image/upload/v1762088650/DMU_qewu5n.png"
    logoAlt: str = ""


class CertificateInput(BaseModel):
    name: str = Field(..., min_length=1)
    issuer: str = Field(..., min_length=1)
    type: str = "Certification"
    icon: str = "Award"
    description: str = ""
    skills: List[str] = Field(default_factory=list)


class RecommendationInput(BaseModel):
    name: str = Field(..., min_length=1)
    initials: str = ""
    role: str = Field(..., min_length=1)
    relationship: str = ""
    date: str = ""
    paragraphs: List[str] = Field(..., min_length=1)


class SmtpConfigInput(BaseModel):
    smtp_server: str = Field(..., min_length=1)
    smtp_port: int = Field(587, ge=1, le=65535)
    smtp_username: str = ""
    smtp_password: Optional[str] = None
    to_email: str = ""
    use_tls: bool = True


class SmtpTestRequest(BaseModel):
    recipient: Optional[EmailStr] = None


# Resume file path
RESUME_PATH = Path(__file__).parent / "resume" / "resume.pdf"


def _send_email_via_smtp(subject: str, body: str, reply_to: Optional[str] = None, recipient_override: Optional[str] = None) -> None:
    cfg = load_smtp_config()
    smtp_server = cfg.get("smtp_server", "")
    smtp_port = int(cfg.get("smtp_port", 587))
    smtp_username = cfg.get("smtp_username", "")
    smtp_password = cfg.get("smtp_password", "")
    to_email = recipient_override or cfg.get("to_email") or smtp_username
    use_tls = bool(cfg.get("use_tls", True))

    if not smtp_server or not smtp_username or not smtp_password or not to_email:
        raise HTTPException(
            status_code=500,
            detail="SMTP is not configured yet. Sign in to /admin → SMTP Configuration to set SMTP credentials.",
        )

    msg = MIMEMultipart()
    msg["From"] = smtp_username
    msg["To"] = to_email
    if reply_to:
        msg["Reply-To"] = reply_to
    msg["Subject"] = subject
    msg.attach(MIMEText(body, "plain"))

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
        raise HTTPException(status_code=500, detail=f"SMTP error: {exc}") from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to send email: {exc}") from exc


# ---------------------------------------------------------------------------
# Health & Public Endpoints
# ---------------------------------------------------------------------------
@app.get("/")
async def root():
    return {"message": "Personal Website & Portfolio Admin API", "version": "2.0.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.get("/api/portfolio")
async def get_public_portfolio():
    """Public endpoint returning all editable portfolio sections."""
    return load_portfolio_data()


@app.post("/api/contact", response_model=EmailResponse)
async def send_contact_email(contact: ContactForm):
    """Send email from contact form submission using live SMTP config."""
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
        subject=f"New Contact Form Submission from {contact.name}",
        body=body,
        reply_to=contact.email,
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
# Authentication Endpoints (Static Backend Username & Password)
# ---------------------------------------------------------------------------
@app.post("/api/auth/login")
async def admin_login(payload: LoginRequest):
    if not verify_credentials(payload.username, payload.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password.",
        )
    return create_access_token(payload.username.strip())


@app.get("/api/auth/me")
async def admin_me(admin_user: str = Depends(require_admin)):
    return {"authenticated": True, "username": admin_user}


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
        data["companyLogoAlt"] = f"{data['company']} workspace"
    return add_item("work_experiences", data, prepend=True)


@app.put("/api/admin/work-experience/{item_id}")
async def admin_update_experience(item_id: int, payload: WorkExperienceInput, _: str = Depends(require_admin)):
    data = payload.model_dump()
    if not data["companyLogoAlt"]:
        data["companyLogoAlt"] = f"{data['company']} workspace"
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
    saved = save_smtp_config(payload.model_dump())
    return {
        "success": True,
        "message": "SMTP configuration saved.",
        "config": sanitize_smtp_config(saved),
    }


@app.post("/api/admin/smtp/test")
async def admin_test_smtp(payload: SmtpTestRequest, admin_user: str = Depends(require_admin)):
    _send_email_via_smtp(
        subject="Portfolio SMTP Test Email",
        body=f"Hello,\n\nThis is a test email triggered from your Personal Website Admin panel by '{admin_user}'.\nYour SMTP configuration is working properly!",
        recipient_override=payload.recipient,
    )
    return {"success": True, "message": "Test email sent successfully!"}


@app.post("/api/admin/reset")
async def admin_reset_defaults(_: str = Depends(require_admin)):
    return reset_portfolio_data()


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
