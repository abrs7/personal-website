FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Run as an unprivileged user; /app/data must be a writable volume.
RUN useradd --create-home --uid 10001 appuser \
    && mkdir -p /app/data /app/resume \
    && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000

# Bound to all interfaces *inside the container only*; publish it to 127.0.0.1
# on the host (docker run -p 127.0.0.1:8000:8000) so Caddy is the only reachable
# entry point.
CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips='*'"]
