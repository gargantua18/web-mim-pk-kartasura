"""Data riil MI Muhammadiyah PK Kartasura dari mimpk-kartasura.sch.id (diambil 29-12-2026).

Aman dijalankan berulang. Foto sengaja tidak disertakan karena belum ada izin tertulis.
"""
from datetime import datetime

from django.core.management.base import BaseCommand
from django.utils import timezone

from web.models import Agenda, Berita, Layanan, Pengurus, Profil, Tautan


def wib(*args):
    return timezone.make_aware(datetime(*args))


PROFIL = dict(
    nama="MI Muhammadiyah Program Khusus Kartasura",
    nama_singkat="MIM PK Kartasura",
    jenis=Profil.Jenis.PENDIDIKAN,
    organisasi_induk="Pimpinan Ranting Muhammadiyah Kartasura",
    tagline="Sekolah Para Bintang",
    tentang=(
        "Madrasah ibtidaiyah swasta di Kartasura, Sukoharjo, dengan pembelajaran yang unik dan "
        "menyenangkan untuk membentuk anak berakhlak mulia serta sukses di dunia dan akhirat. "
        "NSM 111233110062, NPSN 60711722."
    ),
    sejarah=(
        "Berdiri pada 1970 sebagai MI Muhammadiyah Kartasura. Pada 2008 pengelolaannya diambil alih "
        "Pimpinan Ranting Muhammadiyah Kartasura dan namanya menjadi MI Muhammadiyah PK Kartasura.\n"
        "Pada 2010 madrasah memakai pendekatan Multiple Intelligences. Pada 2016 memperoleh izin "
        "madrasah inklusi dari Kementerian Agama dan membuka program Tahfidzul Qur'an. Program Sains, "
        "Math and English (SME) serta program Kreatif dimulai pada 2017."
    ),
    visi=(
        "Rumusan visi resmi belum tersedia di sumber publik. Semboyan di beranda madrasah: "
        "Memupuk benih kesalehan serta unggul dalam prestasi berdasarkan iman dan taqwa."
    ),
    misi=(
        "Membentuk siswa yang senang belajar dan kreatif\n"
        "Membekali kemampuan dasar yang kuat dan pengetahuan luas\n"
        "Menumbuhkan rasa percaya diri dan kemampuan berkomunikasi\n"
        "Menumbuhkan kepedulian terhadap masyarakat dan lingkungan\n"
        "Membina keimanan dan akhlak yang baik"
    ),
    alamat="Jl. Slamet Riyadi No. 80, Dusun II, Kartasura, Sukoharjo, Jawa Tengah 57167",
    telepon="(0271) 780689",
    jam_layanan="Senin-Kamis 07.00-17.00, Jumat-Sabtu 07.00-11.00 WIB",
    angka1_label="Tahun berdiri", angka1_nilai="1970",
    angka2_label="Siswa (data 2020)", angka2_nilai="556",
    angka3_label="Ruang kelas", angka3_nilai="24",
)

LAYANAN = [
    ("Kelas Kreatif Reguler", "Kurikulum Kementerian Agama dipadukan program madrasah.",
     "Memadukan kurikulum Kementerian Agama dengan program khas madrasah agar belajar menarik dan menyenangkan."),
    ("Kelas Tahfidzul Qur'an", "Kelas bagi anak yang berbakat menghafal Al-Qur'an.",
     "Kelas untuk anak berbakat menghafal Al-Qur'an, agar memiliki kedekatan yang langgeng dengan Al-Qur'an."),
    ("International Class Programme (ICP)", "Kelas berwawasan global dan berkarakter Islami.",
     "Berfokus pada bahasa Inggris, berpikir kritis, kreativitas, komunikasi, kolaborasi, dan literasi digital. "
     "Bekerja sama dengan National Geographic Learning melalui PT Sentra Edu Global (MoA 22 Mei 2026)."),
    ("Hizbul Wathan", "Kepanduan wajib untuk kelas 4-6.",
     "Dilaksanakan pada Sabtu pekan pertama dan ketiga untuk melatih kecakapan, tanggung jawab, dan ketangguhan."),
    ("Tapak Suci", "Ekstrakurikuler pencak silat kelas 1-6.", "Ekstrakurikuler pilihan, sepekan sekali."),
    ("Menggambar", "Ekstrakurikuler seni gambar kelas 1-6.", "Ekstrakurikuler pilihan, sepekan sekali."),
    ("Menari", "Ekstrakurikuler tari kelas 1-6.", "Ekstrakurikuler pilihan, sepekan sekali."),
    ("Futsal", "Ekstrakurikuler futsal kelas 1-6.", "Ekstrakurikuler pilihan, sepekan sekali."),
    ("Bulu Tangkis", "Ekstrakurikuler bulu tangkis kelas 1-6.", "Ekstrakurikuler pilihan, sepekan sekali."),
    ("Desain Grafis", "Menggambar digital untuk kelas 1-6.",
     "Belajar menggambar digital dengan perangkat lunak, terutama CorelDraw, sepekan sekali."),
    ("Mathematic Club", "Pendalaman matematika kelas 3-6.",
     "Untuk siswa yang ingin memperkuat kemampuan atau berprestasi di matematika, sepekan sekali."),
]

BERITA = [
    ("MIM PK Kartasura Fun Run 2025", wib(2025, 10, 30, 8, 0),
     "Keluarga besar madrasah mengikuti lari bersama di Edutorium UMS.",
     "Fun Run 2025 digelar pada 30 Oktober 2025 di Edutorium UMS dan diikuti sekitar 1.500 peserta. "
     "Selain lari bersama, acara diisi kegiatan parenting, penampilan band, serta stan kuliner dan sponsor. "
     "Tujuannya mempererat hubungan madrasah, orang tua, dan siswa serta mengajak hidup sehat."),
    ("Spiritual Building Training untuk Siswa Kelas 6", wib(2025, 2, 21, 8, 0),
     "Bekal mental dan spiritual siswa kelas 6 menjelang ujian akhir.",
     "Pada Jumat, 21 Februari 2025, madrasah mengadakan Spiritual Building Training di Auditorium "
     "Moh. Djazman UMS. Kegiatan berisi motivasi, muhasabah, dan pembinaan akhlak. Orang tua turut hadir "
     "dan mendapat arahan mendampingi anak di rumah."),
    ("Festival Inklusi SETARA", wib(2024, 12, 19, 8, 0),
     "Memperingati Hari Disabilitas Internasional lewat seni dan talenta.",
     "Festival bertema SETARA (Seni, Talenta, dan Aksi Ramah Disabilitas) diadakan di Luwes Kartasura "
     "pada 19 Desember 2024. Acaranya antara lain lomba mewarnai, menggambar, dan menyanyi yang diikuti "
     "peserta dari beberapa sekolah inklusi, umum, dan luar biasa."),
]

AGENDA = [
    ("Festival Inklusi SETARA", wib(2024, 12, 19, 8, 0), "Luwes Kartasura"),
    ("Spiritual Building Training Kelas 6", wib(2025, 2, 21, 8, 0), "Auditorium Moh. Djazman UMS"),
    ("MIM PK Kartasura Fun Run 2025", wib(2025, 10, 30, 8, 0), "Edutorium UMS"),
]

TAUTAN = [
    ("Website resmi MIM PK Kartasura", "https://mimpk-kartasura.sch.id/"),
    ("PDM Sukoharjo", "https://pdmsukoharjo.or.id/"),
    ("PP Muhammadiyah", "https://muhammadiyah.or.id/"),
]


class Command(BaseCommand):
    help = "Isi database dengan data riil MIM PK Kartasura"

    def handle(self, *args, **options):
        Profil.objects.update_or_create(pk=1, defaults=PROFIL)
        Pengurus.objects.update_or_create(
            nama="Misnanto, S.Pd.",
            defaults={"jabatan": "Kepala Madrasah", "periode": "2026-sekarang", "urutan": 1},
        )
        for i, (nama, ringkasan, deskripsi) in enumerate(LAYANAN, 1):
            Layanan.objects.update_or_create(
                nama=nama, defaults={"ringkasan": ringkasan, "deskripsi": deskripsi, "urutan": i})
        for judul, tanggal, ringkasan, isi in BERITA:
            Berita.objects.update_or_create(judul=judul, defaults={
                "tanggal_terbit": tanggal, "ringkasan": ringkasan, "isi": isi, "status": "terbit"})
        for nama, waktu, tempat in AGENDA:
            Agenda.objects.update_or_create(
                nama=nama, defaults={"waktu_mulai": waktu, "tempat": tempat})
        for i, (nama, url) in enumerate(TAUTAN, 1):
            Tautan.objects.update_or_create(url=url, defaults={"nama": nama, "urutan": i})
        self.stdout.write(self.style.SUCCESS("Data MIM PK Kartasura berhasil diisi."))
