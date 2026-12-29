# Website MI Muhammadiyah PK Kartasura

Tugas 2 Pemrograman Web berbasis Framework (TIF1336).

## Anggota
| Nama | NIM |
|---|---|
| M. Hafidz Azahari Yafi | L200210234 |

## Objek
MI Muhammadiyah Program Khusus Kartasura · AUM pendidikan · Kartasura, Sukoharjo, Jawa Tengah ·
organisasi induk: Pimpinan Ranting Muhammadiyah Kartasura.

## Sumber data (diambil 29 Desember 2026)
| Data | Sumber |
|---|---|
| Nama, alamat, telepon, NSM, NPSN, jam layanan | https://mimpk-kartasura.sch.id/profil/ |
| Sejarah, kepala madrasah, tujuan (ditampilkan sebagai misi), jumlah siswa 2020 | https://mimpk-kartasura.sch.id/sejarah-tujuan/ |
| Tagline, semboyan, jumlah ruang kelas (dari testimoni di beranda) | https://mimpk-kartasura.sch.id/ |
| Program kelas | https://mimpk-kartasura.sch.id/kelas/ |
| Ekstrakurikuler | https://mimpk-kartasura.sch.id/ekstrakurikuler/ |
| Fun Run 2025 | https://mimpk-kartasura.sch.id/mimpk-kartasuran-fun-run-2025/ |
| Spiritual Building Training | https://mimpk-kartasura.sch.id/mi-muhammadiyah-pk-kartasura-selenggarakan-spiritual-building-training-untuk-siswa-kelas-6/ |
| Festival Inklusi SETARA | https://mimpk-kartasura.sch.id/festival-inklusi-mim-pk-kartasura-merayakan-hari-disabilitas-internasional-dengan-tema-setara/ |

Catatan: ringkasan ditulis ulang. Visi resmi belum tersedia. Jam pada agenda (08.00) adalah nilai isian
karena sumber hanya memuat tanggal. Agenda mendatang belum tersedia. Foto dan logo madrasah tidak dipakai
karena belum ada izin, sehingga `seed_data` tidak menyertakan gambar.

## Arsitektur
```mermaid
flowchart LR
  B[Browser] --> FE["React + Vite (Vercel, domain sendiri)"]
  B -->|HTTPS, JSON| API["Django + DRF (Render)"]
  API --> DB[(PostgreSQL - Neon/Supabase)]
  API --> S[(Supabase Storage)]
```

## Menjalankan di laptop
```bash
cd backend
cp .env.example .env        # DEBUG=True
uv sync
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py createsuperuser
uv run python manage.py runserver

cd ../frontend              # terminal kedua
cp .env.example .env
npm ci
npm run dev                 # http://localhost:3000
```

## Docker
```bash
docker compose up --build
docker compose exec api uv run python manage.py seed_data
docker compose exec api uv run python manage.py createsuperuser
```

## Test
`cd backend && uv run python manage.py test`

## Produksi
| Komponen | URL | Platform dan alasan |
|---|---|---|
| Frontend | (isi) | Vercel: mendukung Vite dan domain sendiri dengan HTTPS otomatis |
| API | (isi) | Render: bisa membangun dari Dockerfile yang sama |
| Swagger | (isi)/api/docs/ | |

### Domain dan DNS
Registrar: (isi). Domain: (isi).

| Tipe | Nama | Nilai |
|---|---|---|
| CNAME | (isi subdomain) | (nilai yang ditampilkan Vercel) |

## Environment variable
Lihat `backend/.env.example` dan `frontend/.env.example`.

## Penyimpanan token
Login memakai JWT. Token *access* (30 menit) dan *refresh* (1 hari) disimpan di `sessionStorage`,
sehingga hilang saat tab ditutup. Risikonya: skrip yang disisipkan lewat XSS bisa membacanya.
Mitigasi: React meng-escape teks, `dangerouslySetInnerHTML` tidak dipakai, dan masa berlaku access pendek.
Saat access kedaluwarsa, frontend memakai refresh token; jika itu juga gagal, pengguna kembali ke `/masuk`.

## Kode yang dipakai ulang
Tidak ada kode Tugas 1.

## Bantuan AI
Kode, data awal, dan dokumentasi awal disusun dengan bantuan Claude (Anthropic).
