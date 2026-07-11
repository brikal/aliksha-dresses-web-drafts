"""
Products App — Views

WHAT IS A ViewSet?
A ViewSet combines the logic for multiple related views (list, detail, etc.)
into a single class. ReadOnlyModelViewSet provides list() and retrieve() actions.

QUERY OPTIMIZATION:
- prefetch_related('images', 'variants', 'reviews') loads all related data
  in just 4 database queries instead of N+1 queries (huge performance boost!)
"""

from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Product, Category
from .serializers import (
    ProductListSerializer, ProductDetailSerializer, CategorySerializer
)
from .filters import ProductFilter


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """
    /api/products/          → List all active products (with filters)
    /api/products/{slug}/   → Get product detail by slug
    /api/products/featured/ → Get only featured products
    """
    queryset = Product.objects.all().select_related(
        'category'
    ).prefetch_related(
        'images', 'variants', 'reviews'
    )
    lookup_field = 'slug'

    def get_queryset(self):
        qs = self.queryset
        # If user is admin, they can see all products. Otherwise, only active ones.
        if self.request.user and self.request.user.is_staff:
            return qs
        return qs.filter(is_active=True)

    # Enable filtering, searching, and ordering
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = ProductFilter
    search_fields = ['name', 'craft', 'fabric', 'category__name']
    ordering_fields = ['price', 'created_at', 'name']

    def get_serializer_class(self):
        """Use lightweight serializer for lists and full serializer for detail."""
        if self.action == 'retrieve':
            return ProductDetailSerializer
        return ProductListSerializer

    @action(detail=False, methods=['get'])
    def featured(self, request):
        """GET /api/products/featured/ → Returns only featured products."""
        featured = self.queryset.filter(is_featured=True)
        serializer = ProductListSerializer(featured, many=True, context={'request': request})
        return Response(serializer.data)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    /api/products/categories/ → List all active categories
    """
    queryset = Category.objects.filter(is_active=True).order_by('order')
    serializer_class = CategorySerializer
