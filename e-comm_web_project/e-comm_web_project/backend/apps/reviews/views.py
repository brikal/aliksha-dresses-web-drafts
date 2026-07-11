from rest_framework import generics, permissions
from .models import Review
from .serializers import ReviewSerializer
from apps.products.models import Product


class ReviewListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/reviews/<product_slug>/ → List approved reviews for a product
    POST /api/reviews/<product_slug>/ → Submit a review (requires login)
    """
    serializer_class = ReviewSerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def get_queryset(self):
        product_slug = self.kwargs['product_slug']
        return Review.objects.filter(
            product__slug=product_slug,
            is_approved=True
        ).select_related('user')

    def perform_create(self, serializer):
        product = Product.objects.get(slug=self.kwargs['product_slug'])
        serializer.save(user=self.request.user, product=product)
