# Panduan deploy

## 1. GitHub
Buat repo kosong, lalu di folder proyek:
    git init && git add backend && git commit -m "Tambah backend DRF"
    git add frontend && git commit -m "Tambah frontend React"
    git add . && git commit -m "Tambah Docker, CI, dan dokumentasi"
    git branch -M main && git remote add origin <URL-REPO> && git push -u origin main

## 2. Database (Neon atau Supabase)
Buat project PostgreSQL dan salin connection string-nya. Isi data SEKALI dari laptop:
    cd backend && uv sync
    export DEBUG=True DATABASE_URL="<connection string>"      # PowerShell: $env:DEBUG="True"; $env:DATABASE_URL="..."
    uv run python manage.py migrate
    uv run python manage.py seed_data
    uv run python manage.py createsuperuser

## 3. Media (Supabase Storage)
Buat bucket publik bernama `media`, lalu buat S3 access key di pengaturan Storage.

## 4. Backend (Render, Web Service)
Root Directory `backend`, Runtime Docker. Docker Command:
    sh -c "python manage.py migrate && gunicorn config.wsgi --bind 0.0.0.0:$PORT"
Environment:
- SECRET_KEY = string acak panjang
- DEBUG = False, HTTPS_ONLY = True
- ALLOWED_HOSTS = nama-api.onrender.com
- CSRF_TRUSTED_ORIGINS = https://nama-api.onrender.com
- CORS_ALLOWED_ORIGINS = https://subdomain.domainmu
- DATABASE_URL = dari langkah 2
- S3_BUCKET = media
- S3_ENDPOINT_URL = https://<ref>.supabase.co/storage/v1/s3
- S3_ACCESS_KEY, S3_SECRET_KEY, S3_REGION = dari Supabase
- S3_PUBLIC_DOMAIN = <ref>.supabase.co/storage/v1/object/public/media

## 5. Frontend (Vercel)
Root Directory `frontend`, preset Vite. VITE_API_URL = https://nama-api.onrender.com (tanpa /api).

## 6. Domain
Vercel > Settings > Domains: tambahkan subdomain (mis. mimpk.domainmu), lalu buat CNAME
di DNS registrar sesuai nilai yang ditampilkan Vercel.

## 7. Cek
/api/docs/ terbuka, login /masuk, tambah berita bergambar, kirim pesan, redeploy lalu pastikan gambar masih ada.
Isi URL dan tabel DNS di README.md.
