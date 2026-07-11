from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer, AddToCartSerializer
from apps.products.models import Product, ProductVariant


class CartView(generics.RetrieveAPIView):
    """GET /api/cart/ → View your cart with all items."""
    serializer_class = CartSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        cart, _ = Cart.objects.get_or_create(user=self.request.user)
        return cart


class AddToCartView(APIView):
    """POST /api/cart/add/ → Add a product to your cart."""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = AddToCartSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        cart, _ = Cart.objects.get_or_create(user=request.user)
        product = Product.objects.get(id=serializer.validated_data['product'])

        variant = None
        variant_id = serializer.validated_data.get('variant')
        if variant_id:
            variant = ProductVariant.objects.get(id=variant_id)

        # If item already in cart, increase quantity
        item, created = CartItem.objects.get_or_create(
            cart=cart, product=product, variant=variant,
            defaults={'quantity': serializer.validated_data['quantity']}
        )
        if not created:
            item.quantity += serializer.validated_data['quantity']
            item.save()

        return Response(CartItemSerializer(item, context={'request': request}).data,
                       status=status.HTTP_201_CREATED)


class CartItemUpdateView(generics.UpdateAPIView):
    """PATCH /api/cart/item/<id>/ → Update item quantity."""
    serializer_class = CartItemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(cart__user=self.request.user)


class CartItemDeleteView(generics.DestroyAPIView):
    """DELETE /api/cart/item/<id>/ → Remove item from cart."""
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(cart__user=self.request.user)
