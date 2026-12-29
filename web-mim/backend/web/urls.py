from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from . import views

publik = DefaultRouter()
publik.register("pengurus", views.PengurusViewSet, basename="pengurus")
publik.register("layanan", views.LayananViewSet, basename="layanan")
publik.register("berita", views.BeritaViewSet, basename="berita")
publik.register("agenda", views.AgendaViewSet, basename="agenda")
publik.register("tautan", views.TautanViewSet, basename="tautan")
publik.register("kelola/berita", views.KelolaBeritaViewSet, basename="kelola-berita")
publik.register("kelola/pesan", views.KelolaPesanViewSet, basename="kelola-pesan")

urlpatterns = [
    path("profil/", views.ProfilView.as_view(), name="profil"),
    path("pesan/", views.KirimPesanView.as_view(), name="pesan"),
    path("auth/token/", TokenObtainPairView.as_view(), name="token"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("", include(publik.urls)),
]
