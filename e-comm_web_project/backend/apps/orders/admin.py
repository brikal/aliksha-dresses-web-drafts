from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    readonly_fields = ['product_name', 'price', 'quantity']
    extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['order_number', 'user', 'total', 'status', 'created_at']
    list_filter = ['status', 'is_wholesale']
    list_editable = ['status']
    readonly_fields = ['order_number', 'user', 'total', 'subtotal', 'discount']
    inlines = [OrderItemInline]
