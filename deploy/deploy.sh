#!/usr/bin/env bash
#
# Build and publish the site on the VPS. Run as a user with sudo rights:
#
#     cd /srv/personal-website && ./deploy/deploy.sh
#
set -euo pipefail

REPO_DIR="${REPO_DIR:-/srv/personal-website}"
WEB_ROOT="${WEB_ROOT:-/var/www/abrahamcodes.com}"
SERVICE="${SERVICE:-portfolio-api}"

cd "$REPO_DIR"

echo "==> Pulling latest code"
git pull --ff-only

echo "==> Building frontend"
npm ci
npm run build

echo "==> Publishing to $WEB_ROOT"
sudo mkdir -p "$WEB_ROOT"
# --delete removes files from previous builds; the web root holds nothing else.
sudo rsync -a --delete build/ "$WEB_ROOT/"
sudo chown -R caddy:caddy "$WEB_ROOT"

echo "==> Updating backend dependencies"
cd "$REPO_DIR/backend"
if [ ! -d .venv ]; then
	python3 -m venv .venv
fi
./.venv/bin/pip install --quiet --upgrade pip
./.venv/bin/pip install --quiet -r requirements.txt

echo "==> Restarting $SERVICE"
sudo systemctl restart "$SERVICE"
sleep 2
sudo systemctl --no-pager --lines=5 status "$SERVICE"

echo "==> Health check"
curl -fsS http://127.0.0.1:8000/health && echo
echo "==> Done: https://abrahamcodes.com"
