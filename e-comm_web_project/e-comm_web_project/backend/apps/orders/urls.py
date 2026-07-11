from django.urls import path
from .views import OrderListCreateView, OrderDetailView, WhatsAppOrderView, OrderExportView, OrderStatusUpdateView

urlpatterns = [
    path('', OrderListCreateView.as_view(), name='order-list'),
    path('export/', OrderExportView.as_view(), name='order-export'),
    path('whatsapp/', WhatsAppOrderView.as_view(), name='order-whatsapp'),
    path('<str:order_number>/', OrderDetailView.as_view(), name='order-detail'),
    path('<str:order_number>/status/', OrderStatusUpdateView.as_view(), name='order-status-update'),
]
