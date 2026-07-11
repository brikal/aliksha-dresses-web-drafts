"""
Cart App — Models

HOW THE CART WORKS:
- Each user has exactly ONE Cart (OneToOneField)
- A Cart contains multiple CartItems
- Each CartItem references a Product (and optionally a specific Variant)
- When the user checks out, cart items are converted into OrderItems
"""

from django.db import models
from django.conf import settings


class Cart(models.Model):
    """
    OneToOneField means: each user has exactly one cart.
    This is different from ForeignKey (one-to-many).
    """
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='cart'
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'carts'

    def __str__(self):
        return f"Cart for {self.user.username}"

    @property
    def total(self):
        """Calculate total cart value."""
        return sum(item.subtotal for item in self.items.all())


class CartItem(models.Model):
    """
    One item in the cart. Links to a product and tracks quantity.
    """
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey('products.Product', on_delete=models.CASCADE)
    variant = models.ForeignKey(
        'products.ProductVariant',
        on_delete=models.SET_NULL,
        null=True, blank=True
    )
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        db_table = 'cart_items'

    def __str__(self):
        return f"{self.product.name} x{self.quantity}"

    @property
    def subtotal(self):
        """Price × quantity for this item."""
        return self.product.final_price * self.quantity
