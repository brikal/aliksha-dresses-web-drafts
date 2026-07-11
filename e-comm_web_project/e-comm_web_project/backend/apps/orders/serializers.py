from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'variant', 'product_name', 'price', 'quantity', 'subtotal']
        read_only_fields = ['product_name', 'price']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'status', 'address',
            'subtotal', 'discount', 'total', 'coupon_code',
            'is_wholesale', 'notes', 'items', 'created_at'
        ]
        read_only_fields = ['order_number', 'status', 'subtotal', 'discount', 'total']


class CreateOrderSerializer(serializers.Serializer):
    address_id = serializers.IntegerField()
    coupon_code = serializers.CharField(required=False, allow_blank=True, default='')
    notes = serializers.CharField(required=False, allow_blank=True, default='')
