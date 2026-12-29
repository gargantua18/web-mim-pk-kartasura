from datetime import timedelta

from django.contrib.auth.models import User
from django.core.cache import cache
from django.core.management import call_command
from django.utils import timezone
from rest_framework.test import APITestCase

from web.models import Berita, Pesan

PESAN = {"nama": "Uji", "email": "uji@example.com", "subjek": "Tanya",
         "pesan": "Assalamu'alaikum, saya ingin bertanya."}


class ApiTest(APITestCase):
    def setUp(self):
        cache.clear()
        call_command("seed_data", verbosity=0)
        User.objects.create_user("staf", password="rahasia-uji-123", is_staff=True)
        User.objects.create_user("warga", password="rahasia-uji-123")

    def login(self, nama):
        token = self.client.post("/api/auth/token/", {"username": nama, "password": "rahasia-uji-123"}).data
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token['access']}")

    def test_endpoint_publik_200(self):
        for url in ["profil", "pengurus", "layanan", "layanan/tapak-suci", "berita",
                    "agenda", "agenda/?waktu=selesai", "tautan", "schema"]:
            path = f"/api/{url}" if "?" in url else f"/api/{url}/"
            self.assertEqual(self.client.get(path).status_code, 200, url)

    def test_draf_dan_masa_depan_tersembunyi(self):
        draf = Berita.objects.create(judul="Draf", ringkasan="r", isi="i")
        nanti = Berita.objects.create(judul="Nanti", ringkasan="r", isi="i", status="terbit",
                                      tanggal_terbit=timezone.now() + timedelta(days=3))
        slugs = [b["slug"] for b in self.client.get("/api/berita/").data["results"]]
        for b in (draf, nanti):
            self.assertNotIn(b.slug, slugs)
            self.assertEqual(self.client.get(f"/api/berita/{b.slug}/").status_code, 404)

    def test_pencarian_dan_slug_unik(self):
        a = Berita.objects.create(judul="Zebrakata", ringkasan="r", isi="i", status="terbit")
        b = Berita.objects.create(judul="Zebrakata", ringkasan="r", isi="i", status="terbit")
        self.assertNotEqual(a.slug, b.slug)
        self.assertEqual(self.client.get("/api/berita/?search=Zebrakata").data["count"], 2)

    def test_pesan_valid_201(self):
        self.assertEqual(self.client.post("/api/pesan/", PESAN).status_code, 201)
        self.assertEqual(Pesan.objects.count(), 1)

    def test_pesan_tidak_valid_400(self):
        r = self.client.post("/api/pesan/", {**PESAN, "pesan": "pendek", "email": "x"})
        self.assertEqual(r.status_code, 400)
        self.assertIn("pesan", r.data)
        self.assertIn("email", r.data)

    def test_pesan_dibatasi(self):
        kode = [self.client.post("/api/pesan/", PESAN).status_code for _ in range(6)]
        self.assertEqual(kode[-1], 429)

    def test_kelola_tanpa_token_401(self):
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 401)

    def test_non_staf_403(self):
        self.login("warga")
        self.assertEqual(self.client.get("/api/kelola/berita/").status_code, 403)

    def test_staf_buat_berita_dan_tandai_pesan(self):
        self.login("staf")
        r = self.client.post("/api/kelola/berita/",
                             {"judul": "Baru", "ringkasan": "r", "isi": "i", "status": "terbit"})
        self.assertEqual(r.status_code, 201)
        p = Pesan.objects.create(**PESAN)
        self.assertEqual(self.client.post(f"/api/kelola/pesan/{p.pk}/dibaca/").status_code, 200)
        p.refresh_from_db()
        self.assertTrue(p.sudah_dibaca)
