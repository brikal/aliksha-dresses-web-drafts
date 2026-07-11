"""
Products App — Models

CORE MODELS:
1. Category — product categories (Sarees, Dress Material, etc.)
2. Product — the main product with pricing, discount, stock
3. ProductImage — multiple images per product
4. ProductVariant — size/color variations with separate stock tracking

KEY CONCEPTS:
- SlugField: URL-friendly version of the name (e.g., "bandhani-sarees")
- ForeignKey: one-to-many relationship (one Category has many Products)
- @property: computed field (final_price after discount) — not stored in DB
"""

from django.db import models


class Category(models.Model):
    """
    Product categories like Sarees, Dress Material, etc.
    subcategory allows for sub-grouping (e.g., Sarees → Bandhani, Ajrakh)
    """
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    subcategory = models.CharField(max_length=100, blank=True)
    image = models.ImageField(upload_to='categories/', blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = 'categories'
        verbose_name_plural = 'Categories'
        ordering = ['order']

    def __str__(self):
        if self.subcategory:
            return f"{self.name} → {self.subcategory}"
        return self.name


class Product(models.Model):
    """
    The main product model.

    BUSINESS LOGIC:
    - category: links product to a category (ForeignKey = one-to-many)
    - craft: type of craft (Ajrakh, Bandhani, Batik, etc.)
    - wholesale_price: shown only to wholesale buyers
    - discount_percent: applied to calculate final_price
    - is_featured: shown on homepage featured section
    """
    category = models.ForeignKey(
        Category, on_delete=models.SET_NULL,
        null=True, related_name='products'
    )
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    fabric = models.CharField(max_length=100, blank=True)
    craft = models.CharField(max_length=100, blank=True)  # Ajrakh, Bandhani, Batik
    price = models.DecimalField(max_digits=10, decimal_places=2)
    wholesale_price = models.DecimalField(
        max_digits=10, decimal_places=2, null=True, blank=True
    )
    discount_percent = models.PositiveIntegerField(default=0)
    stock = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'products'
        ordering = ['-created_at']

    def __str__(self):
        return self.name

    @property
    def final_price(self):
        """Calculate price after discount. This is a computed property, not a DB column."""
        from decimal import Decimal
        return self.price * (1 - Decimal(self.discount_percent) / 100)


class ProductImage(models.Model):
    """
    Multiple images per product. One image is marked as 'primary' (shown in listings).
    upload_to='products/' means images are saved to MEDIA_ROOT/products/
    """
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, related_name='images'
    )
    image = models.ImageField(upload_to='products/')
    is_primary = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = 'product_images'
        ordering = ['order']

    def __str__(self):
        return f"Image for {self.product.name} (primary={self.is_primary})"


class ProductVariant(models.Model):
    """
    Variants allow a single product to have multiple options (color, size).
    Each variant has its own stock count and SKU (Stock Keeping Unit).

    Example: "Blue Bandhani Saree" might have variants:
    - Color: Red, Size: Free, SKU: BAN-RED-001
    - Color: Blue, Size: Free, SKU: BAN-BLU-001
    """
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, related_name='variants'
    )
    color = models.CharField(max_length=50, blank=True)
    size = models.CharField(max_length=20, blank=True)
    stock = models.PositiveIntegerField(default=0)
    sku = models.CharField(max_length=100, unique=True)

    class Meta:
        db_table = 'product_variants'

    def __str__(self):
        parts = [self.product.name]
        if self.color:
            parts.append(self.color)
        if self.size:
            parts.append(self.size)
        return ' — '.join(parts)
