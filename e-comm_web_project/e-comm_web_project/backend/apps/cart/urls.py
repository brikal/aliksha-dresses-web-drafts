from django.urls import path
from .views import CartView, AddToCartView, CartItemUpdateView, CartItemDeleteView

urlpatterns = [
    path('', CartView.as_view(), name='cart'),
    path('add/', AddToCartView.as_view(), name='cart-add'),
    path('item/<int:pk>/', CartItemUpdateView.as_view(), name='cart-item-update'),
    path('item/<int:pk>/delete/', CartItemDeleteView.as_view(), name='cart-item-delete'),
]
