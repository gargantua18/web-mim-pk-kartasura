from rest_framework.permissions import BasePermission


class IsStaf(BasePermission):
    """Hanya pengguna login dengan is_staff=True."""

    message = "Hanya akun staf yang dapat mengakses."

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)
