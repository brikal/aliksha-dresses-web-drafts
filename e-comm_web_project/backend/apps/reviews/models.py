"""
Reviews App — Models

MODERATION WORKFLOW:
- Users submit reviews → is_approved defaults to False
- Admin reviews and approves them → is_approved = True
- Only approved reviews are shown to the public via the API
- unique_together ensures one review per user per product
"""

from django.db import models
from django.conf import settings


class Review(models.Model):
    product = models.ForeignKey(
        'products.Product',
        on_delete=models.CASCADE,
        related_name='reviews'
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )
    rating = models.PositiveSmallIntegerField()  # 1–5 stars
    title = models.CharField(max_length=100, blank=True)
    body = models.TextField()
    image = models.ImageField(upload_to='reviews/', blank=True)
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'reviews'
        unique_together = ('product', 'user')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} → {self.product.name} ({self.rating}★)"
