FROM python:3.13-slim
ENV PYTHONUNBUFFERED=1 UV_NO_SYNC=1 UV_CACHE_DIR=/tmp/uv PORT=8000
WORKDIR /app
RUN pip install --no-cache-dir uv
COPY pyproject.toml uv.lock ./
RUN UV_NO_SYNC=0 uv sync --frozen --no-dev --no-cache
ENV PATH="/app/.venv/bin:$PATH"
COPY . .
RUN SECRET_KEY=hanya-untuk-build python manage.py collectstatic --noinput \
    && useradd --create-home app && mkdir -p media && chown app media
USER app
EXPOSE 8000
CMD ["sh", "-c", "gunicorn config.wsgi --bind 0.0.0.0:${PORT}"]
