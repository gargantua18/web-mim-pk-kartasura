from rest_framework import serializers

from .models import Agenda, Berita, Layanan, Pengurus, Pesan, Profil, Tautan

MAKS_GAMBAR = 4 * 1024 * 1024


class ProfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profil
        exclude = ("id",)


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = "__all__"


class LayananSerializer(serializers.ModelSerializer):
    class Meta:
        model = Layanan
        fields = "__all__"


class BeritaListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = ("id", "judul", "slug", "ringkasan", "sampul", "tanggal_terbit")


class BeritaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = "__all__"
        read_only_fields = ("slug",)

    def validate_sampul(self, value):
        if value and value.size > MAKS_GAMBAR:
            raise serializers.ValidationError("Ukuran gambar maksimal 4 MB.")
        return value


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = "__all__"


class TautanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tautan
        fields = "__all__"


class PesanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pesan
        fields = "__all__"
        read_only_fields = ("waktu_kirim", "sudah_dibaca")

    def validate_pesan(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError("Pesan minimal 20 karakter.")
        return value
