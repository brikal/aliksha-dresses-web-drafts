"""
Coupons App — Models

COUPON SYSTEM:
- Supports two types: percentage discount and flat amount discount
- Can be restricted to wholesale buyers only
- Has usage limits and validity dates
- Minimum order amount can be set

VALIDATION LOGIC (in views.py):
1. Check if coupon code exists and is active
2. Check if it's within valid date range
3. Check if usage limit hasn't been reached
4. Check if minimum order amount is met
5. If wholesale-only, check if user is a wholesale buyer
"""

from django.db import models


class Coupon(models.Model):
    TYPE_CHOICES = [
        ('percent', 'Percentage'),
        ('flat', 'Flat Amount'),
    ]

    code = models.CharField(max_length=20, unique=True)
    type = models.CharField(max_length=10, choices=TYPE_CHOICES)
    value = models.DecimalField(max_digits=10, decimal_places=2)
    min_order = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    max_uses = models.PositiveIntegerField(default=1)
    used_count = models.PositiveIntegerField(default=0)
    is_wholesale_only = models.BooleanField(default=False)
    valid_from = models.DateTimeField()
    valid_to = models.DateTimeField()
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = 'coupons'

    def __str__(self):
        if self.type == 'percent':
            return f"{self.code} — {self.value}% off"
        return f"{self.code} — ₹{self.value} off"
