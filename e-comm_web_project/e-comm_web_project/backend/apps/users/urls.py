from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import RegisterView, ProfileView, AddressListCreateView, AddressDetailView

urlpatterns = [
    # Authentication
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),          # JWT login
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),  # Refresh token

    # Profile
    path('profile/', ProfileView.as_view(), name='profile'),

    # Addresses
    path('addresses/', AddressListCreateView.as_view(), name='address-list'),
    path('addresses/<int:pk>/', AddressDetailView.as_view(), name='address-detail'),
]
