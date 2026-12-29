from django.shortcuts import get_object_or_404
from django.utils import timezone
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import filters, generics, mixins, viewsets
from rest_framework.decorators import action
from rest_framework.pagination import PageNumberPagination
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle

from .models import Agenda, Berita, Layanan, Pengurus, Pesan, Profil, Tautan
from .permissions import IsStaf
from .serializers import (
    AgendaSerializer, BeritaListSerializer, BeritaSerializer, LayananSerializer,
    PengurusSerializer, PesanSerializer, ProfilSerializer, TautanSerializer,
)


class EnamPerHalaman(PageNumberPagination):
    page_size = 6


class ProfilView(generics.RetrieveAPIView):
    serializer_class = ProfilSerializer

    def get_object(self):
        return get_object_or_404(Profil)


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.all()
    serializer_class = LayananSerializer
    lookup_field = "slug"


class TautanViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tautan.objects.all()
    serializer_class = TautanSerializer


class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"
    pagination_class = EnamPerHalaman
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]

    def get_queryset(self):
        return Berita.objects.terbit()

    def get_serializer_class(self):
        return BeritaListSerializer if self.action == "list" else BeritaSerializer


@extend_schema(parameters=[OpenApiParameter("waktu", str, enum=["akan-datang", "selesai"])])
class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AgendaSerializer

    def get_queryset(self):
        qs = Agenda.objects.all()
        waktu = self.request.query_params.get("waktu")
        if waktu == "akan-datang":
            return qs.filter(waktu_mulai__gte=timezone.now()).order_by("waktu_mulai")
        if waktu == "selesai":
            return qs.filter(waktu_mulai__lt=timezone.now()).order_by("-waktu_mulai")
        return qs


class KirimPesanView(generics.CreateAPIView):
    authentication_classes = []
    serializer_class = PesanSerializer
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "pesan"


class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all()
    serializer_class = BeritaSerializer
    permission_classes = [IsStaf]
    parser_classes = [MultiPartParser, FormParser, JSONParser]


class KelolaPesanViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    queryset = Pesan.objects.all()
    serializer_class = PesanSerializer
    permission_classes = [IsStaf]

    @extend_schema(request=None)
    @action(detail=True, methods=["post"])
    def dibaca(self, request, pk=None):
        pesan = self.get_object()
        pesan.sudah_dibaca = True
        pesan.save(update_fields=["sudah_dibaca"])
        return Response(self.get_serializer(pesan).data)
