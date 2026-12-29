from django.db import models
from django.utils import timezone
from django.utils.text import slugify


def unique_slug(instance, text):
    """Slug unik: judul sama mendapat akhiran -2, -3, dst."""
    field = instance._meta.get_field("slug")
    base = slugify(text)[: field.max_length - 8] or "item"
    slug, n = base, 2
    others = type(instance)._default_manager.exclude(pk=instance.pk)
    while others.filter(slug=slug).exists():
        slug, n = f"{base}-{n}", n + 1
    return slug


class Profil(models.Model):
    class Jenis(models.TextChoices):
        PRM = "prm", "PRM"
        PENDIDIKAN = "pendidikan", "AUM pendidikan"
        KESEHATAN = "kesehatan", "AUM kesehatan"
        SOSIAL = "sosial", "AUM sosial"
        EKONOMI = "ekonomi", "AUM ekonomi"
        LAINNYA = "lainnya", "AUM lainnya"

    nama = models.CharField(max_length=150)
    nama_singkat = models.CharField(max_length=50)
    jenis = models.CharField(max_length=20, choices=Jenis.choices)
    organisasi_induk = models.CharField(max_length=150)
    tagline = models.CharField(max_length=200, blank=True)
    tentang = models.TextField(blank=True)
    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True, help_text="Satu misi per baris")
    alamat = models.TextField(blank=True)
    telepon = models.CharField(max_length=40, blank=True)
    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=200, blank=True)
    hero = models.ImageField(upload_to="profil/", blank=True)
    angka1_label = models.CharField(max_length=60, blank=True)
    angka1_nilai = models.CharField(max_length=30, blank=True)
    angka2_label = models.CharField(max_length=60, blank=True)
    angka2_nilai = models.CharField(max_length=30, blank=True)
    angka3_label = models.CharField(max_length=60, blank=True)
    angka3_nilai = models.CharField(max_length=30, blank=True)

    class Meta:
        verbose_name_plural = "Profil"

    def save(self, *args, **kwargs):
        self.pk = 1  # hanya boleh satu baris
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = models.CharField(max_length=120)
    jabatan = models.CharField(max_length=120)
    periode = models.CharField(max_length=30, blank=True)
    foto = models.ImageField(upload_to="pengurus/", blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "Pengurus"

    def __str__(self):
        return f"{self.nama} ({self.jabatan})"


class Layanan(models.Model):
    nama = models.CharField(max_length=150)
    slug = models.SlugField(max_length=170, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300)
    deskripsi = models.TextField()
    gambar = models.ImageField(upload_to="layanan/", blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "Layanan/Program"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = unique_slug(self, self.nama)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class BeritaQuerySet(models.QuerySet):
    def terbit(self):
        return self.filter(status=Berita.Status.TERBIT, tanggal_terbit__lte=timezone.now())


class Berita(models.Model):
    class Status(models.TextChoices):
        DRAF = "draf", "Draf"
        TERBIT = "terbit", "Terbit"

    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.CharField(max_length=300)
    isi = models.TextField()
    sampul = models.ImageField(upload_to="berita/", blank=True)
    tanggal_terbit = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAF)

    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit", "-id"]
        verbose_name_plural = "Berita"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = unique_slug(self, self.judul)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    nama = models.CharField(max_length=200)
    waktu_mulai = models.DateTimeField()
    tempat = models.CharField(max_length=200)
    keterangan = models.TextField(blank=True)

    class Meta:
        ordering = ["waktu_mulai"]
        verbose_name_plural = "Agenda"

    def __str__(self):
        return self.nama


class Pesan(models.Model):
    nama = models.CharField(max_length=100)
    email = models.EmailField()
    subjek = models.CharField(max_length=150)
    pesan = models.TextField(max_length=3000)
    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim", "-id"]
        verbose_name_plural = "Pesan masuk"

    def __str__(self):
        return f"{self.nama}: {self.subjek}"


class Tautan(models.Model):
    nama = models.CharField(max_length=120)
    url = models.URLField()
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name_plural = "Tautan terkait"

    def __str__(self):
        return self.nama
