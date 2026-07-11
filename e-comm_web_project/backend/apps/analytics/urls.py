from django.urls import path
from .views import AnalyticsDashboardView, AdminInventoryUpdateView, AdminRestockRequestView

urlpatterns = [
    path('dashboard/', AnalyticsDashboardView.as_view(), name='analytics-dashboard'),
    path('products/<int:product_id>/', AdminInventoryUpdateView.as_view(), name='admin-product-update'),
    path('products/<int:product_id>/restock/', AdminRestockRequestView.as_view(), name='admin-product-restock'),
]
