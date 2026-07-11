from decimal import Decimal
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from .models import Coupon


class ValidateCouponView(APIView):
    """
    POST /api/coupons/validate/
    Validates a coupon code and returns the discount amount.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        code = request.data.get('code', '').upper()
        cart_total = Decimal(str(request.data.get('cart_total', 0)))

        try:
            coupon = Coupon.objects.get(
                code=code,
                is_active=True,
                valid_from__lte=timezone.now(),
                valid_to__gte=timezone.now()
            )
        except Coupon.DoesNotExist:
            return Response(
                {'error': 'Invalid or expired coupon'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if coupon.is_wholesale_only and not request.user.is_wholesale:
            return Response(
                {'error': 'This coupon is for wholesale buyers only'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if coupon.used_count >= coupon.max_uses:
            return Response(
                {'error': 'Coupon usage limit reached'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if cart_total < coupon.min_order:
            return Response(
                {'error': f'Minimum order ₹{coupon.min_order} required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if coupon.type == 'percent':
            discount = cart_total * coupon.value / 100
        else:
            discount = coupon.value

        return Response({
            'discount': float(discount),
            'code': code,
            'type': coupon.type
        })
