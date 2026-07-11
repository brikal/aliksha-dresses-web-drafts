"""
Payments App — Models

RAZORPAY PAYMENT FLOW (for presentation):
1. User clicks "Pay" → Frontend calls our /api/payments/create/ endpoint
2. Our backend creates a Razorpay order via their API → gets razorpay_order_id
3. Frontend opens Razorpay's payment modal (their SDK handles card/UPI/etc.)
4. After payment, Razorpay sends payment_id + signature to our callback
5. Our backend verifies the signature using HMAC → marks payment as 'paid'
6. Order status changes from 'pending' to 'confirmed'

SECURITY: The signature verification ensures the payment data wasn't tampered with.
"""

from django.db import models


class Payment(models.Model):
    STATUS_CHOICES = [
        ('created', 'Created'),
        ('paid', 'Paid'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
    ]

    order = models.OneToOneField(
        'orders.Order',
        on_delete=models.CASCADE,
        related_name='payment'
    )
    razorpay_order_id = models.CharField(max_length=100)
    razorpay_payment_id = models.CharField(max_length=100, blank=True)
    razorpay_signature = models.CharField(max_length=255, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='created')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'payments'

    def __str__(self):
        return f"Payment {self.razorpay_order_id} — {self.status}"
