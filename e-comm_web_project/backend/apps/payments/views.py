"""
Payments App — Views

Razorpay payment flow using HMAC signature verification.
For development without Razorpay keys, the create endpoint
will return a mock response.
"""

import hashlib
import hmac
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from apps.orders.models import Order
from .models import Payment


class CreatePaymentView(APIView):
    """
    POST /api/payments/create/
    Creates a Razorpay order and returns the payment details for the frontend.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        order_number = request.data.get('order_number')
        try:
            order = Order.objects.get(order_number=order_number, user=request.user)
        except Order.DoesNotExist:
            return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

        amount_paise = int(order.total * 100)

        # Check if Razorpay keys are configured
        razorpay_key = getattr(settings, 'RAZORPAY_KEY_ID', None)
        if razorpay_key:
            import razorpay
            client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
            rz_order = client.order.create({
                'amount': amount_paise,
                'currency': 'INR',
                'receipt': order_number
            })
            rz_order_id = rz_order['id']
        else:
            # Mock response for development
            rz_order_id = f'order_dev_{order_number}'

        payment = Payment.objects.create(
            order=order,
            razorpay_order_id=rz_order_id,
            amount=order.total
        )

        return Response({
            'razorpay_order_id': rz_order_id,
            'amount': amount_paise,
            'key': razorpay_key or 'rzp_test_development',
        })


class VerifyPaymentView(APIView):
    """
    POST /api/payments/verify/
    Verifies the Razorpay payment signature and updates order status.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        data = request.data
        razorpay_secret = getattr(settings, 'RAZORPAY_KEY_SECRET', None)

        if razorpay_secret:
            # Verify signature using HMAC-SHA256
            generated_sig = hmac.new(
                razorpay_secret.encode(),
                f"{data['razorpay_order_id']}|{data['razorpay_payment_id']}".encode(),
                hashlib.sha256
            ).hexdigest()

            if generated_sig != data.get('razorpay_signature'):
                return Response({'status': 'failed', 'error': 'Invalid signature'},
                              status=status.HTTP_400_BAD_REQUEST)

        # Update payment record
        try:
            payment = Payment.objects.get(razorpay_order_id=data['razorpay_order_id'])
        except Payment.DoesNotExist:
            return Response({'status': 'failed'}, status=status.HTTP_404_NOT_FOUND)

        payment.razorpay_payment_id = data.get('razorpay_payment_id', '')
        payment.razorpay_signature = data.get('razorpay_signature', '')
        payment.status = 'paid'
        payment.save()

        # Update order status
        payment.order.status = 'confirmed'
        payment.order.save()

        return Response({'status': 'success'})
