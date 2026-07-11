"""
Orders App — Views

ORDER CREATION FLOW:
1. User calls POST /api/orders/ with address_id and optional coupon
2. Backend fetches user's cart items
3. Calculates subtotal, applies coupon discount
4. Creates Order + OrderItems from cart
5. Clears the cart
6. Returns the created order
"""

from decimal import Decimal
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Order, OrderItem
from .serializers import OrderSerializer, CreateOrderSerializer
from apps.cart.models import Cart
from apps.users.models import Address
from apps.coupons.models import Coupon
from django.utils import timezone
from urllib.parse import quote


class OrderListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/orders/ → List your orders
    POST /api/orders/ → Create a new order from your cart
    """
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items')

    def create(self, request, *args, **kwargs):
        serializer = CreateOrderSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = request.user

        # Get user's cart
        try:
            cart = Cart.objects.get(user=user)
        except Cart.DoesNotExist:
            return Response({'error': 'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)

        cart_items = cart.items.select_related('product').all()
        if not cart_items.exists():
            return Response({'error': 'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)

        # Get address
        try:
            address = Address.objects.get(
                id=serializer.validated_data['address_id'],
                user=user
            )
        except Address.DoesNotExist:
            return Response({'error': 'Address not found'}, status=status.HTTP_400_BAD_REQUEST)

        # Calculate subtotal
        subtotal = sum(
            item.product.final_price * item.quantity
            for item in cart_items
        )

        # Apply coupon if provided
        discount = Decimal('0')
        coupon_code = serializer.validated_data.get('coupon_code', '')
        if coupon_code:
            try:
                coupon = Coupon.objects.get(
                    code=coupon_code.upper(),
                    is_active=True,
                    valid_from__lte=timezone.now(),
                    valid_to__gte=timezone.now()
                )
                if coupon.type == 'percent':
                    discount = subtotal * coupon.value / 100
                else:
                    discount = coupon.value
                coupon.used_count += 1
                coupon.save()
            except Coupon.DoesNotExist:
                pass

        total = subtotal - discount

        # Create order
        address_snapshot = {
            'label': address.label,
            'line1': address.line1,
            'line2': address.line2,
            'city': address.city,
            'state': address.state,
            'pincode': address.pincode,
        }

        order = Order.objects.create(
            user=user,
            address=address_snapshot,
            subtotal=subtotal,
            discount=discount,
            total=total,
            coupon_code=coupon_code,
            is_wholesale=user.is_wholesale,
            notes=serializer.validated_data.get('notes', ''),
        )

        # Create order items from cart
        for item in cart_items:
            OrderItem.objects.create(
                order=order,
                product=item.product,
                variant=item.variant,
                product_name=item.product.name,
                price=item.product.final_price,
                quantity=item.quantity,
            )

        # Clear cart
        cart_items.delete()

        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED
        )


class OrderDetailView(generics.RetrieveAPIView):
    """GET /api/orders/<order_number>/ → View order detail."""
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = 'order_number'

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items')


class WhatsAppOrderView(APIView):
    """
    POST /api/orders/whatsapp/ → Generate a WhatsApp message URL for the order.
    Used to share order details via WhatsApp.
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        order_number = request.data.get('order_number')
        try:
            order = Order.objects.get(order_number=order_number, user=request.user)
        except Order.DoesNotExist:
            return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

        items_text = '\n'.join([
            f"• {item.product_name} x{item.quantity} - ₹{item.price}"
            for item in order.items.all()
        ])
        message = (
            f"Hello Aliksha! 🛍️\n"
            f"Order #{order.order_number}\n\n"
            f"{items_text}\n\n"
            f"Total: ₹{order.total}"
        )
        wa_number = "919375711330"  # Aliksha WhatsApp number
        wa_url = f"https://wa.me/{wa_number}?text={quote(message)}"
        return Response({'whatsapp_url': wa_url})


import csv
from django.http import HttpResponse

class OrderExportView(APIView):
    """
    GET /api/orders/export/ → Download a CSV file of all orders.
    Requires Admin privileges.
    """
    permission_classes = [permissions.IsAdminUser]

    def get(self, request, *args, **kwargs):
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="orders_export.csv"'
        
        writer = csv.writer(response)
        writer.writerow(['Order ID', 'Customer', 'Date', 'Status', 'Total (INR)', 'Wholesale'])

        orders = Order.objects.all().order_by('-created_at')
        for order in orders:
            writer.writerow([
                order.order_number,
                order.user.email,
                order.created_at.strftime("%Y-%m-%d %H:%M"),
                order.status,
                order.total,
                "Yes" if order.is_wholesale else "No"
            ])
            
        return response


class OrderStatusUpdateView(APIView):
    """
    PATCH /api/orders/<order_number>/status/
    Requires Admin privileges. Updates order status.
    Automation: Logs 'Simulated Email Sent' on status changes.
    """
    permission_classes = [permissions.IsAdminUser]

    def patch(self, request, order_number):
        try:
            order = Order.objects.get(order_number=order_number)
        except Order.DoesNotExist:
            return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

        new_status = request.data.get('status')
        if not new_status:
            return Response({'error': 'No status provided'}, status=status.HTTP_400_BAD_REQUEST)

        order.status = new_status
        order.save()

        # AUTOMATION: Simulated Email / Action
        print("--------------------------------------------------")
        print(f"AUTOMATION TRIGGERED: Order {order_number} status updated to '{new_status}'")
        if new_status == 'shipped':
            print(f">> MOCK EMAIL SENT to {order.user.email}: 'Your order has been shipped! Track it here...'")
        elif new_status == 'delivered':
            print(f">> MOCK WHATSAPP MSG SENT to {order.user.phone}: 'Your order was delivered! Leave a review...'")
        print("--------------------------------------------------")

        return Response({'success': True, 'status': new_status})
