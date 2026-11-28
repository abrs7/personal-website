# abrahamcodes.com

Personal portfolio site: a React/Vite single-page frontend plus a small FastAPI
backend that serves the contact form, the public portfolio data, and a protected
admin CMS at `/admin`.

## Stack

- **Frontend** — React 19, Vite 7, TailwindCSS, React Router 7
- **Backend** — FastAPI, served by Uvicorn on loopback
- **Edge** — Caddy terminates TLS, serves the built SPA, proxies `/api/*`
- **Storage** — JSON files under `backend/data/` (no database)

## Local development

Requires Node 20+ and Python 3.11–3.14.

```bash
npm install
npm start                 # http://127.0.0.1:3000, proxies /api to :8000

cd backend
python3 -m venv .venv && ./.venv/bin/pip install -r requirements.txt
cp .env.example .env      # then fill it in — see "Admin credentials" below
./.venv/bin/uvicorn main:app --reload --port 8000
```

Set `DEBUG=true` in `backend/.env` for local work. That enables `/docs` and the
localhost CORS origins; both stay off in production.

## Admin credentials

There are **no default credentials**. If `ADMIN_USERNAME` and a password are not
configured, every admin route returns `503` and `/admin` cannot be signed into.
That is deliberate: an unset deployment is locked, not wide open.

Generate a password hash and a token secret:

```bash
cd backend && python auth.py hash
```

Paste the two emitted lines into `backend/.env`:

```
ADMIN_USERNAME=<your username>
ADMIN_PASSWORD_HASH=scrypt$16384$8$1$...
ADMIN_TOKEN_SECRET=<64 hex chars>
```

`ADMIN_TOKEN_SECRET` must be random and at least 32 characters. It is never
derived from the password — anything derived from a public value would let
someone recompute the key and mint their own admin tokens.

## Deploying to the VPS

One-time setup on the server:

```bash
# 1. User and directories
sudo useradd --system --home /srv/personal-website --shell /usr/sbin/nologin portfolio
sudo mkdir -p /srv/personal-website /var/www/abrahamcodes.com
sudo chown -R "$USER":"$USER" /srv/personal-website

# 2. Code
git clone https://github.com/abrs7/personal-website.git /srv/personal-website
cd /srv/personal-website

# 3. Backend environment
cd backend
python3 -m venv .venv
./.venv/bin/pip install -r requirements.txt
cp .env.example .env
python auth.py hash          # paste output into .env
chmod 600 .env
sudo chown -R portfolio:portfolio /srv/personal-website/backend/data
sudo chown portfolio:portfolio /srv/personal-website/backend/.env

# 4. Service
sudo cp /srv/personal-website/deploy/portfolio-api.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now portfolio-api

# 5. Caddy
sudo cp /srv/personal-website/deploy/Caddyfile /etc/caddy/Caddyfile
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Thereafter, each release is:

```bash
cd /srv/personal-website && ./deploy/deploy.sh
```

### Required `backend/.env` on the VPS

| Variable | Value |
| --- | --- |
| `ADMIN_USERNAME` | your admin username |
| `ADMIN_PASSWORD_HASH` | output of `python auth.py hash` |
| `ADMIN_TOKEN_SECRET` | 64 random hex characters |
| `ALLOWED_ORIGINS` | `https://abrahamcodes.com,https://www.abrahamcodes.com` |
| `TRUST_PROXY_HEADERS` | `true` (Caddy sets `X-Forwarded-For`) |
| `BIND_HOST` | `127.0.0.1` |
| `DEBUG` | `false` |
| `SMTP_SERVER` / `SMTP_PORT` | e.g. `smtp.gmail.com` / `587` |
| `SMTP_USERNAME` / `SMTP_PASSWORD` | sending account and app password |
| `TO_EMAIL` | where contact-form mail is delivered |

### Firewall

Only 80 and 443 should be reachable. The API listens on loopback and must not be
exposed:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable
```

### Backups

`backend/data/` holds every CMS edit and the SMTP settings, and nothing else
keeps a copy:

```bash
# /etc/cron.daily/portfolio-backup
tar czf /var/backups/portfolio-$(date +\%F).tar.gz /srv/personal-website/backend/data
find /var/backups -name 'portfolio-*.tar.gz' -mtime +30 -delete
```

## Security notes

- Admin tokens are HMAC-signed, expire after 8 hours, and can be revoked
  server-side via `POST /api/auth/logout`.
- Login is throttled to 5 attempts per 15 minutes per IP; the contact form to 5
  submissions per hour.
- The SMTP test endpoint only delivers to the configured recipient, and the
  stored SMTP password is never forwarded to a newly nominated server.
- `/docs`, `/redoc` and `/openapi.json` are disabled unless `DEBUG=true`.
- Production builds carry no source maps.
