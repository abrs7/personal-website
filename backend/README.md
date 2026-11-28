# Backend API

FastAPI service behind abrahamcodes.com: public portfolio data, the contact
form, resume download, and the protected admin CMS.

## Setup

```bash
python3 -m venv .venv
./.venv/bin/pip install -r requirements.txt
cp .env.example .env
python auth.py hash        # generates ADMIN_PASSWORD_HASH + ADMIN_TOKEN_SECRET
chmod 600 .env
```

There are no default credentials. Without `ADMIN_USERNAME` and a password, every
admin route returns `503` and `/admin` cannot be signed into.

Add your resume as `resume/resume.pdf` (gitignored).

## Running

```bash
# Development (enables /docs via DEBUG=true in .env)
./.venv/bin/uvicorn main:app --reload --port 8000

# Production — loopback only, behind Caddy
./.venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000 \
    --proxy-headers --forwarded-allow-ips 127.0.0.1
```

## Endpoints

### Public
- `GET /health` — health check
- `GET /api/portfolio` — editable portfolio sections
- `POST /api/contact` — contact form (5/hour per IP)
- `GET /api/resume/download` — resume PDF

### Authentication
- `POST /api/auth/login` — returns a bearer token (5 attempts/15 min per IP)
- `GET /api/auth/me` — current session
- `POST /api/auth/logout` — revokes **all** issued tokens

### Admin (bearer token required)
- `GET|POST|PUT|DELETE /api/admin/work-experience[/{id}]`
- `GET|POST|PUT|DELETE /api/admin/education[/{id}]`
- `GET|POST|PUT|DELETE /api/admin/certificates[/{id}]`
- `GET|POST|PUT|DELETE /api/admin/recommendations[/{id}]`
- `GET|PUT /api/admin/smtp` — SMTP settings (password returned masked)
- `POST /api/admin/smtp/test` — test email to the configured recipient only
- `POST /api/admin/reset` — restore default content

## Data

`data/portfolio_data.json` holds CMS content; `data/smtp_config.json` holds SMTP
settings and is written `0600`. Both are gitignored and are the only state the
service keeps — back them up.

## Security behaviour worth knowing

- Changing the SMTP server, port or username requires re-entering the password,
  so a stored credential is never transmitted to a newly nominated host.
- Contact-form input is stripped of CR/LF before reaching any mail header.
- SMTP failures return a generic message to the client; details go to the log.
- `/docs`, `/redoc` and `/openapi.json` only exist when `DEBUG=true`.
