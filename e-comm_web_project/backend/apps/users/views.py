"""
Users App — Views

VIEW TYPES USED:
- CreateAPIView: handles POST requests (register)
- RetrieveUpdateAPIView: handles GET and PUT/PATCH (profile)
- ListCreateAPIView: handles GET (list) and POST (create) — addresses
"""

from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .serializers import RegisterSerializer, UserSerializer, AddressSerializer
from .models import Address

User = get_user_model()


class RegisterView(generics.CreateAPIView):
    """
    POST /api/auth/register/
    Creates a new user account. No authentication required.
    """
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class ProfileView(generics.RetrieveUpdateAPIView):
    """
    GET /api/auth/profile/    → View your profile
    PUT /api/auth/profile/    → Update your profile
    Requires authentication (JWT token in header).
    """
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        """Return the currently logged-in user."""
        return self.request.user


class AddressListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/auth/addresses/ → List all your addresses
    POST /api/auth/addresses/ → Add a new address
    """
    serializer_class = AddressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        """Only return addresses belonging to the current user."""
        return Address.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        """Automatically set the user when creating an address."""
        serializer.save(user=self.request.user)


class AddressDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET    /api/auth/addresses/<id>/ → View one address
    PUT    /api/auth/addresses/<id>/ → Update an address
    DELETE /api/auth/addresses/<id>/ → Delete an address
    """
    serializer_class = AddressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(user=self.request.user)
