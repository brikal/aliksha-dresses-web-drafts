# ALIKSHA DRESSES & KURTIS — COMPLETE E-COMMERCE BUILD GUIDE
### Production-Ready | Django REST + React + Tailwind | Mobile-First | Luxury Ethnic Fashion

---

## DESIGN IDENTITY (LOCKED — DO NOT DEVIATE)

```
Brand Colors (derived from logo):
  --teal-primary:    #00B4C5   (logo cyan — CTA, accents, links)
  --green-deep:      #1A7A6E   (logo dark teal — headings, nav bg)
  --gold-accent:     #F5A623   (logo gold — badges, highlights, stars)
  --navy-text:       #1B1F5E   (logo blue — body text, primary text)
  --off-white:       #FAF8F5   (background — warm, not cold)
  --surface:         #FFFFFF
  --muted:           #8A8FA8
  --border:          #E8E3DC

Typography:
  Display:  'Playfair Display' (Google Fonts) — headings, brand name
  Body:     'DM Sans' (Google Fonts) — UI, descriptions, buttons
  Accent:   'Cormorant Garamond' — product names, luxury labels

Luxury Design Rules:
  - Generous whitespace (min 48px section padding mobile)
  - Gold used sparingly (badges, prices, stars only)
  - Images always full-bleed or 4:5 portrait ratio for mobile
  - No shadows heavier than 0 4px 24px rgba(0,0,0,0.08)
  - Rounded corners: 4px (buttons), 8px (cards), 16px (modals)
  - Mobile nav: bottom tab bar (thumb-friendly)
```

---

## PHASE 1 — PROJECT INITIALIZATION

### 1.1 Folder Structure

```
aliksha/
├── backend/                  # Django project
│   ├── config/               # settings, urls, wsgi, asgi
│   ├── apps/
│   │   ├── users/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── cart/
│   │   ├── payments/
│   │   ├── reviews/
│   │   ├── coupons/
│   │   └── wishlist/
│   ├── media/                # uploaded product images
│   ├── requirements.txt
│   └── .env
│
├── frontend/                 # React app
│   ├── public/
│   │   └── assets/logos/
│   ├── src/
│   │   ├── api/              # axios instances + endpoints
│   │   ├── components/       # reusable UI
│   │   ├── pages/            # route-level components
│   │   ├── hooks/            # custom React hooks
│   │   ├── store/            # Zustand global state
│   │   ├── utils/
│   │   └── styles/           # global CSS + tailwind config
│   ├── .env
│   └── vite.config.js
│
└── README.md
```

### 1.2 Backend Setup

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install django djangorestframework djangorestframework-simplejwt \
  django-cors-headers django-environ Pillow psycopg2-binary \
  razorpay dj-database-url gunicorn whitenoise django-filter \
  django-storages boto3

pip freeze > requirements.txt

# Create project
django-admin startproject config .
python manage.py startapp users
python manage.py startapp products
python manage.py startapp orders
python manage.py startapp cart
python manage.py startapp payments
python manage.py startapp reviews
python manage.py startapp coupons
python manage.py startapp wishlist
```

### 1.3 Backend `.env`

```env
SECRET_KEY=your-secret-key
DEBUG=False
DATABASE_URL=postgresql://user:pass@host:5432/aliksha_db
ALLOWED_HOSTS=yourdomain.com,api.yourdomain.com
RAZORPAY_KEY_ID=rzp_live_xxx
RAZORPAY_KEY_SECRET=xxx
FRONTEND_URL=https://yourdomain.com
MEDIA_ROOT=/media
```

### 1.4 `config/settings.py` (key sections)

```python
import environ, dj_database_url
env = environ.Env()
environ.Env.read_env()

INSTALLED_APPS = [
    # django defaults...
    'rest_framework', 'corsheaders', 'django_filters',
    'apps.users', 'apps.products', 'apps.orders',
    'apps.cart', 'apps.payments', 'apps.reviews',
    'apps.coupons', 'apps.wishlist',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # ... rest of defaults
    'whitenoise.middleware.WhiteNoiseMiddleware',
]

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ),
    'DEFAULT_FILTER_BACKENDS': ['django_filters.rest_framework.DjangoFilterBackend'],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
}

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=30),
}

DATABASES = {'default': dj_database_url.parse(env('DATABASE_URL'))}

CORS_ALLOWED_ORIGINS = [env('FRONTEND_URL')]
CORS_ALLOW_CREDENTIALS = True

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'
```

### 1.5 Frontend Setup

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install tailwindcss @tailwindcss/vite axios zustand \
  react-router-dom @radix-ui/react-dialog @radix-ui/react-toast \
  lucide-react react-hot-toast framer-motion react-image-gallery \
  react-lazy-load-image-component
```

### 1.6 `tailwind.config.js`

```js
export default {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: '#00B4C5', dark: '#0097A7' },
        'green-deep': '#1A7A6E',
        gold: '#F5A623',
        navy: '#1B1F5E',
        'off-white': '#FAF8F5',
        muted: '#8A8FA8',
        border: '#E8E3DC',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        accent: ['Cormorant Garamond', 'serif'],
      },
    },
  },
}
```

### 1.7 Git Setup

```bash
git init
echo "venv/ node_modules/ .env *.pyc __pycache__ media/" > .gitignore
git add . && git commit -m "init: project scaffold"
```

---

## PHASE 2 — DATABASE DESIGN

### 2.1 Models

**`apps/users/models.py`**
```python
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    phone = models.CharField(max_length=15, blank=True)
    is_wholesale = models.BooleanField(default=False)
    whatsapp_number = models.CharField(max_length=15, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Address(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='addresses')
    label = models.CharField(max_length=50)  # Home, Office
    line1 = models.CharField(max_length=255)
    line2 = models.CharField(max_length=255, blank=True)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pincode = models.CharField(max_length=10)
    is_default = models.BooleanField(default=False)
```

**`apps/products/models.py`**
```python
class Category(models.Model):
    name = models.CharField(max_length=100)          # Sarees, Dress Material
    slug = models.SlugField(unique=True)
    subcategory = models.CharField(max_length=100, blank=True)  # Bandhani, Ajrakh
    image = models.ImageField(upload_to='categories/', blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='products')
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    fabric = models.CharField(max_length=100, blank=True)
    craft = models.CharField(max_length=100, blank=True)  # Ajrakh, Bandhani, Batik
    price = models.DecimalField(max_digits=10, decimal_places=2)
    wholesale_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    discount_percent = models.PositiveIntegerField(default=0)
    stock = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def final_price(self):
        return self.price * (1 - self.discount_percent / 100)

class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/')
    is_primary = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

class ProductVariant(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='variants')
    color = models.CharField(max_length=50, blank=True)
    size = models.CharField(max_length=20, blank=True)
    stock = models.PositiveIntegerField(default=0)
    sku = models.CharField(max_length=100, unique=True)
```

**`apps/cart/models.py`**
```python
class Cart(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='cart')
    updated_at = models.DateTimeField(auto_now=True)

class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    variant = models.ForeignKey(ProductVariant, on_delete=models.SET_NULL, null=True, blank=True)
    quantity = models.PositiveIntegerField(default=1)
```

**`apps/orders/models.py`**
```python
class Order(models.Model):
    STATUS = [('pending','Pending'),('confirmed','Confirmed'),
              ('processing','Processing'),('shipped','Shipped'),
              ('delivered','Delivered'),('cancelled','Cancelled'),('refunded','Refunded')]

    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='orders')
    order_number = models.CharField(max_length=20, unique=True)
    status = models.CharField(max_length=20, choices=STATUS, default='pending')
    address = models.JSONField()           # snapshot of address at order time
    subtotal = models.DecimalField(max_digits=10, decimal_places=2)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    coupon_code = models.CharField(max_length=50, blank=True)
    is_wholesale = models.BooleanField(default=False)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    variant = models.ForeignKey(ProductVariant, on_delete=models.SET_NULL, null=True, blank=True)
    product_name = models.CharField(max_length=255)   # snapshot
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.PositiveIntegerField()
```

**`apps/payments/models.py`**
```python
class Payment(models.Model):
    STATUS = [('created','Created'),('paid','Paid'),('failed','Failed'),('refunded','Refunded')]
    order = models.OneToOneField(Order, on_delete=models.CASCADE, related_name='payment')
    razorpay_order_id = models.CharField(max_length=100)
    razorpay_payment_id = models.CharField(max_length=100, blank=True)
    razorpay_signature = models.CharField(max_length=255, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS, default='created')
    created_at = models.DateTimeField(auto_now_add=True)
```

**`apps/reviews/models.py`**
```python
class Review(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='reviews')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.PositiveSmallIntegerField()   # 1–5
    title = models.CharField(max_length=100, blank=True)
    body = models.TextField()
    image = models.ImageField(upload_to='reviews/', blank=True)
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('product', 'user')
```

**`apps/coupons/models.py`**
```python
class Coupon(models.Model):
    TYPE = [('percent','Percentage'),('flat','Flat Amount')]
    code = models.CharField(max_length=20, unique=True)
    type = models.CharField(max_length=10, choices=TYPE)
    value = models.DecimalField(max_digits=10, decimal_places=2)
    min_order = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    max_uses = models.PositiveIntegerField(default=1)
    used_count = models.PositiveIntegerField(default=0)
    is_wholesale_only = models.BooleanField(default=False)
    valid_from = models.DateTimeField()
    valid_to = models.DateTimeField()
    is_active = models.BooleanField(default=True)
```

**`apps/wishlist/models.py`**
```python
class Wishlist(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='wishlist')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'product')
```

---

## PHASE 3 — BACKEND API

### 3.1 URL Structure (`config/urls.py`)

```python
urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/',     include('apps.users.urls')),
    path('api/products/', include('apps.products.urls')),
    path('api/cart/',     include('apps.cart.urls')),
    path('api/orders/',   include('apps.orders.urls')),
    path('api/payments/', include('apps.payments.urls')),
    path('api/reviews/',  include('apps.reviews.urls')),
    path('api/coupons/',  include('apps.coupons.urls')),
    path('api/wishlist/', include('apps.wishlist.urls')),
]
```

### 3.2 All API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register/` | No | Register user |
| POST | `/api/auth/login/` | No | JWT login |
| POST | `/api/auth/token/refresh/` | No | Refresh token |
| GET/PUT | `/api/auth/profile/` | Yes | View/update profile |
| GET/POST | `/api/auth/addresses/` | Yes | List/add addresses |
| GET | `/api/products/` | No | List products (filters) |
| GET | `/api/products/{slug}/` | No | Product detail |
| GET | `/api/products/categories/` | No | Category list |
| GET | `/api/products/featured/` | No | Featured products |
| GET | `/api/products/search/?q=` | No | Search |
| GET/POST/DELETE | `/api/cart/` | Yes | Cart CRUD |
| POST | `/api/cart/add/` | Yes | Add item |
| PATCH | `/api/cart/item/{id}/` | Yes | Update quantity |
| DELETE | `/api/cart/item/{id}/` | Yes | Remove item |
| GET/POST | `/api/orders/` | Yes | List/create orders |
| GET | `/api/orders/{order_number}/` | Yes | Order detail |
| POST | `/api/payments/create/` | Yes | Create Razorpay order |
| POST | `/api/payments/verify/` | Yes | Verify & confirm payment |
| GET/POST/DELETE | `/api/wishlist/` | Yes | Wishlist CRUD |
| GET/POST | `/api/reviews/{product_slug}/` | Yes | Reviews |
| POST | `/api/coupons/validate/` | Yes | Validate coupon |
| POST | `/api/orders/whatsapp/` | Yes | WhatsApp order trigger |

### 3.3 Key View Logic

**Products ViewSet (`apps/products/views.py`)**
```python
from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Product, Category
from .serializers import ProductSerializer, CategorySerializer
from .filters import ProductFilter

class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Product.objects.filter(is_active=True).prefetch_related('images', 'variants', 'reviews')
    serializer_class = ProductSerializer
    lookup_field = 'slug'
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = ProductFilter
    search_fields = ['name', 'craft', 'fabric', 'category__name']
    ordering_fields = ['price', 'created_at']

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.filter(is_active=True).order_by('order')
    serializer_class = CategorySerializer
```

**Product Filter (`apps/products/filters.py`)**
```python
import django_filters
from .models import Product

class ProductFilter(django_filters.FilterSet):
    min_price = django_filters.NumberFilter(field_name='price', lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name='price', lookup_expr='lte')
    craft = django_filters.CharFilter(lookup_expr='icontains')
    category = django_filters.CharFilter(field_name='category__slug')
    in_stock = django_filters.BooleanFilter(method='filter_in_stock')

    def filter_in_stock(self, qs, name, value):
        return qs.filter(stock__gt=0) if value else qs

    class Meta:
        model = Product
        fields = ['category', 'craft', 'fabric', 'is_featured']
```

**Payment Views (`apps/payments/views.py`)**
```python
import razorpay, hmac, hashlib
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from apps.orders.models import Order
from .models import Payment

client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

class CreatePaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        order_number = request.data.get('order_number')
        order = Order.objects.get(order_number=order_number, user=request.user)
        amount_paise = int(order.total * 100)
        rz_order = client.order.create({'amount': amount_paise, 'currency': 'INR', 'receipt': order_number})
        payment = Payment.objects.create(
            order=order,
            razorpay_order_id=rz_order['id'],
            amount=order.total
        )
        return Response({'razorpay_order_id': rz_order['id'], 'amount': amount_paise, 'key': settings.RAZORPAY_KEY_ID})

class VerifyPaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        data = request.data
        sig = hmac.new(
            settings.RAZORPAY_KEY_SECRET.encode(),
            f"{data['razorpay_order_id']}|{data['razorpay_payment_id']}".encode(),
            hashlib.sha256
        ).hexdigest()

        if sig == data['razorpay_signature']:
            payment = Payment.objects.get(razorpay_order_id=data['razorpay_order_id'])
            payment.razorpay_payment_id = data['razorpay_payment_id']
            payment.razorpay_signature = data['razorpay_signature']
            payment.status = 'paid'
            payment.save()
            payment.order.status = 'confirmed'
            payment.order.save()
            return Response({'status': 'success'})
        return Response({'status': 'failed'}, status=400)
```

**WhatsApp Order (`apps/orders/views.py` — add method)**
```python
class WhatsAppOrderView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        order_number = request.data.get('order_number')
        order = Order.objects.get(order_number=order_number, user=request.user)
        items_text = '\n'.join([f"• {i.product_name} x{i.quantity} - ₹{i.price}" for i in order.items.all()])
        message = f"Hello Aliksha! 🛍️\nOrder #{order.order_number}\n\n{items_text}\n\nTotal: ₹{order.total}"
        wa_number = "91XXXXXXXXXX"  # Replace with Aliksha WhatsApp number
        wa_url = f"https://wa.me/{wa_number}?text={requests.utils.quote(message)}"
        return Response({'whatsapp_url': wa_url})
```

**Coupon Validation**
```python
class ValidateCouponView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        from django.utils import timezone
        code = request.data.get('code', '').upper()
        cart_total = Decimal(request.data.get('cart_total', 0))
        try:
            coupon = Coupon.objects.get(code=code, is_active=True,
                valid_from__lte=timezone.now(), valid_to__gte=timezone.now())
        except Coupon.DoesNotExist:
            return Response({'error': 'Invalid or expired coupon'}, status=400)

        if coupon.is_wholesale_only and not request.user.is_wholesale:
            return Response({'error': 'This coupon is for wholesale buyers only'}, status=400)
        if coupon.used_count >= coupon.max_uses:
            return Response({'error': 'Coupon usage limit reached'}, status=400)
        if cart_total < coupon.min_order:
            return Response({'error': f'Minimum order ₹{coupon.min_order} required'}, status=400)

        discount = (cart_total * coupon.value / 100) if coupon.type == 'percent' else coupon.value
        return Response({'discount': float(discount), 'code': code, 'type': coupon.type})
```

### 3.4 Admin Panel (`apps/products/admin.py`)

```python
from django.contrib import admin
from .models import Product, ProductImage, ProductVariant, Category

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1

class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'discount_percent', 'stock', 'is_active', 'is_featured']
    list_editable = ['is_active', 'is_featured', 'discount_percent', 'stock']
    list_filter = ['category', 'craft', 'is_active', 'is_featured']
    search_fields = ['name', 'craft', 'fabric']
    prepopulated_fields = {'slug': ('name',)}
    inlines = [ProductImageInline, ProductVariantInline]
    actions = ['mark_active', 'mark_inactive', 'mark_featured']

    def mark_active(self, request, qs): qs.update(is_active=True)
    def mark_inactive(self, request, qs): qs.update(is_active=False)
    def mark_featured(self, request, qs): qs.update(is_featured=True)

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'subcategory', 'is_active', 'order']
    list_editable = ['is_active', 'order']
    prepopulated_fields = {'slug': ('name',)}

# Register all other models
from apps.orders.models import Order, OrderItem
class OrderItemInline(admin.TabularInline):
    model = OrderItem
    readonly_fields = ['product_name', 'price', 'quantity']
    extra = 0

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['order_number', 'user', 'total', 'status', 'created_at']
    list_filter = ['status', 'is_wholesale']
    list_editable = ['status']
    readonly_fields = ['order_number', 'user', 'total', 'subtotal', 'discount']
    inlines = [OrderItemInline]

from apps.reviews.models import Review
@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['product', 'user', 'rating', 'is_approved', 'created_at']
    list_editable = ['is_approved']
```

---

## PHASE 4 — FRONTEND ARCHITECTURE

### 4.1 Route Structure

```
/                          → HomePage
/products                  → ProductListPage
/products/:slug            → ProductDetailPage
/categories/:slug          → CategoryPage
/cart                      → CartPage
/checkout                  → CheckoutPage
/checkout/success          → OrderSuccessPage
/account                   → AccountPage (profile, orders, wishlist)
/account/orders/:id        → OrderDetailPage
/login                     → LoginPage
/register                  → RegisterPage
/about                     → AboutPage
/contact                   → ContactPage
/wholesale                 → WholesalePage
```

### 4.2 State Management (Zustand)

```js
// src/store/useCartStore.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../api/axios'

export const useCartStore = create(persist((set, get) => ({
  items: [],
  count: 0,

  fetchCart: async () => {
    const { data } = await api.get('/cart/')
    set({ items: data.items, count: data.items.length })
  },

  addItem: async (productId, variantId, quantity = 1) => {
    await api.post('/cart/add/', { product: productId, variant: variantId, quantity })
    get().fetchCart()
  },

  removeItem: async (itemId) => {
    await api.delete(`/cart/item/${itemId}/`)
    get().fetchCart()
  },

  updateQty: async (itemId, quantity) => {
    await api.patch(`/cart/item/${itemId}/`, { quantity })
    get().fetchCart()
  },

  clearCart: () => set({ items: [], count: 0 }),
}), { name: 'aliksha-cart' }))

// src/store/useAuthStore.js
export const useAuthStore = create(persist((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: (user, token) => set({ user, token, isAuthenticated: true }),
  logout: () => {
    localStorage.removeItem('aliksha-auth')
    set({ user: null, token: null, isAuthenticated: false })
  },
  updateUser: (user) => set({ user }),
}), { name: 'aliksha-auth' }))
```

### 4.3 Axios Instance

```js
// src/api/axios.js
import axios from 'axios'
import { useAuthStore } from '../store/useAuthStore'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api
```

### 4.4 Component Library

```
src/components/
├── ui/
│   ├── Button.jsx          # variants: primary, secondary, ghost, gold
│   ├── Badge.jsx           # craft label, discount %, stock status
│   ├── SkeletonCard.jsx    # product card loading state
│   ├── Modal.jsx           # Radix-based
│   └── Toast.jsx           # react-hot-toast config
├── layout/
│   ├── Navbar.jsx          # desktop top nav + mobile bottom tab bar
│   ├── Footer.jsx
│   └── PageWrapper.jsx
├── product/
│   ├── ProductCard.jsx
│   ├── ProductGrid.jsx
│   ├── ProductImageGallery.jsx
│   ├── ProductFilters.jsx
│   └── ReviewCard.jsx
├── cart/
│   ├── CartDrawer.jsx      # slide-in cart
│   └── CartItem.jsx
└── home/
    ├── HeroBanner.jsx
    ├── CategoryRow.jsx
    ├── FeaturedProducts.jsx
    └── CraftStorySection.jsx
```

### 4.5 Key Components (Code)

**`ProductCard.jsx`**
```jsx
import { Heart, ShoppingBag } from 'lucide-react'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { useCartStore } from '../../store/useCartStore'
import { useWishlistStore } from '../../store/useWishlistStore'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  const { addItem } = useCartStore()
  const { toggle, isWishlisted } = useWishlistStore()
  const primary = product.images.find(i => i.is_primary) || product.images[0]
  const wishlisted = isWishlisted(product.id)

  return (
    <div className="group relative bg-surface rounded-lg overflow-hidden border border-border hover:border-teal transition-all duration-300">
      <Link to={`/products/${product.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden">
          <LazyLoadImage
            src={primary?.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.discount_percent > 0 && (
            <span className="absolute top-2 left-2 bg-gold text-white text-xs font-body font-semibold px-2 py-1 rounded">
              {product.discount_percent}% OFF
            </span>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-body text-sm">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      <button
        onClick={() => toggle(product.id)}
        className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-sm"
      >
        <Heart size={16} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-muted'} />
      </button>

      <div className="p-3">
        {product.craft && (
          <span className="text-xs text-teal font-body uppercase tracking-wider">{product.craft}</span>
        )}
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-accent text-navy text-base leading-tight mt-1 line-clamp-2">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-display text-navy font-semibold">₹{parseFloat(product.final_price).toLocaleString('en-IN')}</span>
          {product.discount_percent > 0 && (
            <span className="text-muted text-sm line-through">₹{parseFloat(product.price).toLocaleString('en-IN')}</span>
          )}
        </div>
        {product.stock > 0 && (
          <button
            onClick={() => addItem(product.id, null, 1)}
            className="mt-3 w-full py-2 bg-navy text-white text-sm font-body rounded flex items-center justify-center gap-2 hover:bg-green-deep transition-colors"
          >
            <ShoppingBag size={14} /> Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}
```

**`Navbar.jsx` (Mobile-First Bottom Tab Bar)**
```jsx
import { Home, Search, ShoppingBag, Heart, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '../../store/useCartStore'

export default function Navbar() {
  const { count } = useCartStore()
  const { pathname } = useLocation()

  const tabs = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Shop', href: '/products' },
    { icon: ShoppingBag, label: 'Cart', href: '/cart', badge: count },
    { icon: Heart, label: 'Wishlist', href: '/account?tab=wishlist' },
    { icon: User, label: 'Account', href: '/account' },
  ]

  return (
    <>
      {/* Desktop Navbar */}
      <header className="hidden md:flex items-center justify-between px-8 py-4 bg-green-deep sticky top-0 z-50">
        <Link to="/">
          <img src="/assets/logos/aliksha_logo.webp" alt="Aliksha" className="h-12" />
        </Link>
        <nav className="flex gap-8 font-body text-white/90 text-sm">
          {['Shop','Sarees','Dress Material','Wholesale','About','Contact'].map(item => (
            <Link key={item} to={`/${item.toLowerCase().replace(' ','-')}`}
              className="hover:text-gold transition-colors">{item}</Link>
          ))}
        </nav>
        <div className="flex gap-4 items-center">
          <Link to="/cart" className="relative">
            <ShoppingBag className="text-white" size={22} />
            {count > 0 && <span className="absolute -top-1 -right-1 bg-gold text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{count}</span>}
          </Link>
          <Link to="/account"><User className="text-white" size={22} /></Link>
        </div>
      </header>

      {/* Mobile Top Bar */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-green-deep sticky top-0 z-50">
        <Link to="/"><img src="/assets/logos/aliksha_logo.webp" alt="Aliksha" className="h-8" /></Link>
        <Link to="/cart" className="relative">
          <ShoppingBag className="text-white" size={22} />
          {count > 0 && <span className="absolute -top-1 -right-1 bg-gold text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{count}</span>}
        </Link>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border flex justify-around py-2 safe-area-bottom">
        {tabs.map(({ icon: Icon, label, href, badge }) => {
          const active = pathname === href
          return (
            <Link key={label} to={href} className="flex flex-col items-center gap-1 relative">
              <div className="relative">
                <Icon size={22} className={active ? 'text-teal' : 'text-muted'} />
                {badge > 0 && <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">{badge}</span>}
              </div>
              <span className={`text-[10px] font-body ${active ? 'text-teal' : 'text-muted'}`}>{label}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}
```

**`HeroBanner.jsx`**
```jsx
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function HeroBanner() {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] bg-green-deep overflow-hidden flex items-center">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'url(/assets/ajrakh-pattern.png)', backgroundSize: '300px' }} />

      <div className="relative z-10 px-6 md:px-16 max-w-2xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-gold font-body text-sm uppercase tracking-[0.2em]"
        >
          Crafted with Heritage
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="font-display text-4xl md:text-6xl text-white leading-tight mt-3"
        >
          Timeless Indian<br />
          <span className="text-gold">Craftsmanship</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="font-body text-white/70 mt-4 text-base leading-relaxed"
        >
          Ajrakh, Bandhani & Batik — sarees and dress materials straight from our jetpur workshop.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
          className="flex gap-4 mt-8"
        >
          <Link to="/products" className="bg-gold text-white font-body px-6 py-3 rounded text-sm hover:bg-amber-500 transition-colors">
            Shop Now
          </Link>
          <Link to="/wholesale" className="border border-white/40 text-white font-body px-6 py-3 rounded text-sm hover:border-gold hover:text-gold transition-colors">
            Wholesale Inquiry
          </Link>
        </motion.div>
      </div>

      {/* Hero product image */}
      <div className="absolute right-0 bottom-0 w-1/2 h-full hidden md:block">
        <img src="/assets/hero-saree.jpg" alt="Featured Saree"
          className="w-full h-full object-cover object-top opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-deep to-transparent" />
      </div>
    </section>
  )
}
```

**`CheckoutPage.jsx` — Razorpay Integration**
```jsx
import { useState } from 'react'
import api from '../api/axios'
import { useCartStore } from '../store/useCartStore'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore()
  const navigate = useNavigate()
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [selectedAddress, setSelectedAddress] = useState(null)

  const subtotal = items.reduce((acc, i) => acc + parseFloat(i.price) * i.quantity, 0)
  const total = subtotal - discount

  const validateCoupon = async () => {
    try {
      const { data } = await api.post('/coupons/validate/', { code: couponCode, cart_total: subtotal })
      setDiscount(data.discount)
      toast.success(`Coupon applied! Saved ₹${data.discount}`)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid coupon')
    }
  }

  const handlePayment = async () => {
    // 1. Create order in backend
    const { data: order } = await api.post('/orders/', {
      address_id: selectedAddress,
      coupon_code: couponCode,
    })

    // 2. Create Razorpay payment
    const { data: paymentData } = await api.post('/payments/create/', {
      order_number: order.order_number,
    })

    // 3. Open Razorpay modal
    const options = {
      key: paymentData.key,
      amount: paymentData.amount,
      currency: 'INR',
      name: 'Aliksha Dresses & Kurtis',
      description: `Order #${order.order_number}`,
      image: '/assets/logos/aliksha_logomark.png',
      order_id: paymentData.razorpay_order_id,
      handler: async (response) => {
        // 4. Verify payment
        await api.post('/payments/verify/', response)
        clearCart()
        navigate(`/checkout/success?order=${order.order_number}`)
      },
      prefill: { name: '', email: '', contact: '' },
      theme: { color: '#1A7A6E' },
    }

    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-24">
      <h1 className="font-display text-2xl text-navy mb-6">Checkout</h1>
      {/* Address selector, order summary, coupon input, pay button */}
      {/* ... render items, show subtotal, discount, total ... */}
      <button onClick={handlePayment}
        className="w-full bg-teal text-white py-4 rounded font-body font-semibold text-base mt-6">
        Pay ₹{total.toLocaleString('en-IN')} Securely
      </button>
    </div>
  )
}
```

> Add Razorpay script to `index.html`:
```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

---

## PHASE 5 — LUXURY UI SYSTEM

### 5.1 Skeleton Loader
```jsx
export function SkeletonCard() {
  return (
    <div className="rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-[4/5] bg-border" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-border rounded w-1/3" />
        <div className="h-4 bg-border rounded w-3/4" />
        <div className="h-4 bg-border rounded w-1/2" />
      </div>
    </div>
  )
}
```

### 5.2 Micro-interactions (global CSS)
```css
/* src/styles/global.css */
* { -webkit-tap-highlight-color: transparent; }

.btn-primary {
  transition: transform 80ms ease, box-shadow 200ms ease;
}
.btn-primary:active { transform: scale(0.97); }

.product-card:hover .add-to-cart-btn {
  opacity: 1;
  transform: translateY(0);
}
.add-to-cart-btn {
  opacity: 0;
  transform: translateY(8px);
  transition: all 200ms ease;
}

/* Smooth page transitions */
.page-enter { animation: fadeUp 300ms ease forwards; }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

---

## PHASE 6 — PERFORMANCE & SECURITY

### Performance
- **Images**: Serve WebP from Django using Pillow. Store on Cloudinary (free tier) using `django-cloudinary-storage`.
- **API**: Use `select_related` / `prefetch_related` on all list views. Add `django-cachalot` for query caching in v2.
- **Frontend**: React.lazy + Suspense all page-level routes. Vite handles code splitting automatically.
- **Pagination**: Backend `PAGE_SIZE = 20`. Frontend uses Intersection Observer for infinite scroll.

### Security
```python
# settings.py additions for production
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True

# Validate payment signature server-side (never trust client)
# Rate limit auth endpoints
pip install django-ratelimit
```
- Never expose `RAZORPAY_KEY_SECRET` to frontend
- All order-creation endpoints require `IsAuthenticated`
- Admin panel: change default `/admin/` URL to something private
- Validate all user inputs in serializers with explicit `validate_*` methods

---

## PHASE 7 — DEPLOYMENT (RECOMMENDED STACK)

**Recommended (Cost-effective + Scalable):**
- Frontend → **Vercel** (free, auto CDN, auto HTTPS)
- Backend → **Railway** (better than Render for Django, $5/mo)
- Database → **Railway PostgreSQL** (included)
- Media → **Cloudinary** (free 25GB)

### 7.1 Backend (Railway)

```bash
# Install gunicorn + whitenoise (already in requirements.txt)

# Procfile
web: gunicorn config.wsgi:application --bind 0.0.0.0:$PORT

# railway.json
{
  "build": { "builder": "NIXPACKS" },
  "deploy": { "startCommand": "python manage.py migrate && gunicorn config.wsgi" }
}
```

```bash
# Railway CLI
railway login
railway new
railway link
railway variables set SECRET_KEY=... DEBUG=False DATABASE_URL=...
railway up
```

### 7.2 Frontend (Vercel)

```bash
# frontend/.env.production
VITE_API_URL=https://your-railway-app.up.railway.app/api

# Deploy
npm install -g vercel
vercel --prod
```

Set custom domain in Vercel dashboard → your existing domain → add DNS CNAME.

### 7.3 Media (Cloudinary)

```python
# settings.py
DEFAULT_FILE_STORAGE = 'cloudinary_storage.storage.MediaCloudinaryStorage'
CLOUDINARY_STORAGE = {
    'CLOUD_NAME': env('CLOUDINARY_CLOUD_NAME'),
    'API_KEY': env('CLOUDINARY_API_KEY'),
    'API_SECRET': env('CLOUDINARY_API_SECRET'),
}
```

---

## PHASE 8 — SCALABILITY ROADMAP

These are built in a way that adding them later requires NO database restructuring:

| Feature | Add When | How |
|--------|----------|-----|
| Multi-vendor / supplier tracking | When adding new suppliers | Add `Supplier` FK to `Product` |
| SMS notifications | Post-launch | Integrate Fast2SMS API in order signals |
| Advanced analytics | 3 months | Add `django-analytical` + Google Analytics 4 |
| App (React Native) | 6 months | APIs are already REST — reuse 100% |
| Elasticsearch | 1000+ products | Replace `search_fields` with `django-elasticsearch-dsl` |
| Redis cache | High traffic | Add `django-redis` + cache product list views |
| Multi-warehouse stock | Wholesale expansion | Add `Warehouse` model + `StockEntry` |

---

## PHASE 9 — FINAL VALIDATION CHECKLIST

### Backend
- [ ] All models migrated, no pending migrations
- [ ] Admin panel accessible at custom URL
- [ ] JWT login returns access + refresh tokens
- [ ] Product list filtered by category, craft, price
- [ ] Cart persists across sessions
- [ ] Coupon rejects expired/over-limit/wrong-type codes
- [ ] Razorpay signature verified server-side
- [ ] Order status updates post-payment
- [ ] WhatsApp URL generated correctly with encoded message
- [ ] Reviews only show `is_approved=True` to public
- [ ] Wholesale price shown to `is_wholesale=True` users only

### Frontend
- [ ] Mobile bottom tab bar works on iOS Safari (safe-area-inset)
- [ ] Product images lazy-load with skeleton placeholder
- [ ] Cart count updates without page refresh
- [ ] Wishlist heart toggled optimistically
- [ ] Coupon field applies/removes discount in real time
- [ ] Razorpay modal opens with Aliksha branding
- [ ] Post-payment redirect to success page clears cart
- [ ] 404 page exists
- [ ] All routes protected (cart, checkout, account) redirect to login

### Deployment
- [ ] HTTPS active on custom domain
- [ ] `DEBUG=False` in production
- [ ] CORS allows only your frontend domain
- [ ] Cloudinary serving images (not local `/media/`)
- [ ] Environment variables not committed to Git
- [ ] Run `python manage.py check --deploy` — no issues

---

*Built for Aliksha Dresses & Kurtis | Jetpur | Scale-ready from Day 1*
