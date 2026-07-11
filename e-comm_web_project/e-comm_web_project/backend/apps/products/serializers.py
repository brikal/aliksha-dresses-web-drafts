"""
Products App — Serializers

NESTED SERIALIZERS:
ProductSerializer includes nested images, variants, and reviews.
This means a single API call to /api/products/bandhani-saree/ returns
ALL related data in one response — no need for multiple API calls.
"""

from django.db import models as db_models
from rest_framework import serializers
from .models import Category, Product, ProductImage, ProductVariant


class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'subcategory', 'image', 'product_count']

    def get_product_count(self, obj):
        return obj.products.filter(is_active=True).count()


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'is_primary', 'order']


class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = ['id', 'color', 'size', 'stock', 'sku']


class ProductListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for product listings (less data = faster load)."""
    category_name = serializers.CharField(source='category.name', read_only=True)
    primary_image = serializers.SerializerMethodField()
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'category_name', 'craft', 'fabric',
            'price', 'final_price', 'discount_percent', 'stock',
            'is_featured', 'primary_image', 'created_at'
        ]

    def get_primary_image(self, obj):
        """Return URL of the primary image, or the first image if no primary is set."""
        primary = obj.images.filter(is_primary=True).first()
        if not primary:
            primary = obj.images.first()
        if primary:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(primary.image.url)
            return primary.image.url
        return None


class ProductDetailSerializer(serializers.ModelSerializer):
    """Full serializer for product detail page — includes all related data."""
    category = CategorySerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    avg_rating = serializers.SerializerMethodField()
    review_count = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'category', 'craft', 'fabric',
            'price', 'final_price', 'wholesale_price', 'discount_percent',
            'stock', 'is_featured', 'images', 'variants',
            'avg_rating', 'review_count', 'created_at'
        ]

    def get_avg_rating(self, obj):
        reviews = obj.reviews.filter(is_approved=True)
        if reviews.exists():
            return round(reviews.aggregate(avg=db_models.Avg('rating'))['avg'], 1)
        return 0

    def get_review_count(self, obj):
        return obj.reviews.filter(is_approved=True).count()
