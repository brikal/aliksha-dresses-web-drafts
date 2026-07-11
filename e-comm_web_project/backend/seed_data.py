"""
Seed script to populate the database with sample data for development/demo.
Run with: python manage.py shell < seed_data.py
"""

import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
sys.path.insert(0, os.path.dirname(__file__))
django.setup()

from django.contrib.auth import get_user_model
from apps.products.models import Category, Product, ProductImage
from apps.coupons.models import Coupon
from django.utils import timezone
from datetime import timedelta

User = get_user_model()

# Create superuser
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@aliksha.in', 'admin123')
    print('✅ Superuser created: admin / admin123')

# Create categories (matching aliksha.in)
categories_data = [
    {'name': 'Sarees', 'slug': 'sarees', 'subcategory': '', 'order': 1},
    {'name': 'Bandhani Sarees', 'slug': 'bandhani-sarees', 'subcategory': 'Bandhani', 'order': 2},
    {'name': 'Cotton Printed Suit Piece', 'slug': 'cotton-printed-suit-piece', 'subcategory': '', 'order': 3},
    {'name': 'Cotton Wax Batik', 'slug': 'cotton-wax-batik', 'subcategory': 'Batik', 'order': 4},
    {'name': 'Designer Work Dresses', 'slug': 'designer-work-dresses', 'subcategory': '', 'order': 5},
    {'name': 'Original Bandhani Suit Materials', 'slug': 'original-bandhani-suit-materials', 'subcategory': 'Bandhani', 'order': 6},
    {'name': 'Ready Made Suit Pieces & Kurtis', 'slug': 'ready-made-suit-pieces-kurtis', 'subcategory': '', 'order': 7},
    {'name': 'Single Suit Pieces', 'slug': 'single-suit-pieces', 'subcategory': '', 'order': 8},
]

for cat_data in categories_data:
    cat, created = Category.objects.get_or_create(
        slug=cat_data['slug'],
        defaults=cat_data
    )
    if created:
        print(f'✅ Category: {cat.name}')

# Create sample products
products_data = [
    {
        'name': 'Royal Bandhani Silk Saree',
        'slug': 'royal-bandhani-silk-saree',
        'description': 'Magnificent hand-tied Bandhani saree in pure silk with intricate dot patterns. Each dot is painstakingly tied by hand using the traditional Bandhani technique passed down through generations in Jetpur.',
        'fabric': 'Pure Silk',
        'craft': 'Bandhani',
        'price': 4500,
        'discount_percent': 15,
        'stock': 25,
        'is_featured': True,
        'category_slug': 'bandhani-sarees',
    },
    {
        'name': 'Ajrakh Block Print Cotton Suit',
        'slug': 'ajrakh-block-print-cotton-suit',
        'description': 'Premium Ajrakh hand block printed cotton suit material with traditional geometric and floral motifs. Made using natural dyes including indigo and madder root.',
        'fabric': 'Cotton',
        'craft': 'Ajrakh',
        'price': 2800,
        'discount_percent': 10,
        'stock': 40,
        'is_featured': True,
        'category_slug': 'cotton-printed-suit-piece',
    },
    {
        'name': 'Batik Print Chanderi Saree',
        'slug': 'batik-print-chanderi-saree',
        'description': 'Elegant hand-painted Batik saree on Chanderi fabric. The wax-resist dyeing technique creates stunning patterns that are unique to each piece.',
        'fabric': 'Chanderi',
        'craft': 'Batik',
        'price': 3200,
        'discount_percent': 0,
        'stock': 15,
        'is_featured': True,
        'category_slug': 'sarees',
    },
    {
        'name': 'Designer Embroidered Kurti',
        'slug': 'designer-embroidered-kurti',
        'description': 'Contemporary designer kurti with intricate thread embroidery. Perfect blend of traditional craftsmanship and modern design. Available in multiple colors.',
        'fabric': 'Rayon',
        'craft': 'Embroidery',
        'price': 1800,
        'discount_percent': 20,
        'stock': 50,
        'is_featured': True,
        'category_slug': 'ready-made-suit-pieces-kurtis',
    },
    {
        'name': 'Cotton Wax Batik Dress Material',
        'slug': 'cotton-wax-batik-dress-material',
        'description': 'Beautiful cotton wax batik dress material with vibrant colors and traditional patterns. Includes top, bottom, and dupatta.',
        'fabric': 'Cotton',
        'craft': 'Batik',
        'price': 1500,
        'discount_percent': 5,
        'stock': 60,
        'is_featured': False,
        'category_slug': 'cotton-wax-batik',
    },
    {
        'name': 'Gaji Silk Bandhani Dupatta',
        'slug': 'gaji-silk-bandhani-dupatta',
        'description': 'Premium Gaji silk dupatta with traditional Bandhani tie-dye work. Light and flowy with vibrant colors that complement any outfit.',
        'fabric': 'Gaji Silk',
        'craft': 'Bandhani',
        'price': 950,
        'discount_percent': 0,
        'stock': 35,
        'is_featured': True,
        'category_slug': 'single-suit-pieces',
    },
    {
        'name': 'Modal Silk Ajrakh Saree',
        'slug': 'modal-silk-ajrakh-saree',
        'description': 'Luxurious modal silk saree with authentic Ajrakh printing. Double-sided printing ensures the saree looks beautiful from every angle.',
        'fabric': 'Modal Silk',
        'craft': 'Ajrakh',
        'price': 5200,
        'discount_percent': 12,
        'stock': 10,
        'is_featured': True,
        'category_slug': 'sarees',
    },
    {
        'name': 'Designer Zari Work Suit',
        'slug': 'designer-zari-work-suit',
        'description': 'Exquisite designer suit with gold zari embroidery. Three-piece set including kurta, palazzo, and matching dupatta. Perfect for festive occasions.',
        'fabric': 'Georgette',
        'craft': 'Zari Work',
        'price': 6500,
        'wholesale_price': 4000,
        'discount_percent': 0,
        'stock': 20,
        'is_featured': False,
        'category_slug': 'designer-work-dresses',
    },
]

for p_data in products_data:
    category_slug = p_data.pop('category_slug')
    category = Category.objects.get(slug=category_slug)
    p_data['category'] = category
    wholesale = p_data.pop('wholesale_price', None)

    product, created = Product.objects.get_or_create(
        slug=p_data['slug'],
        defaults=p_data
    )
    if wholesale and created:
        product.wholesale_price = wholesale
        product.save()
    if created:
        print(f'✅ Product: {product.name}')

# Create sample coupons
coupons_data = [
    {
        'code': 'WELCOME10',
        'type': 'percent',
        'value': 10,
        'min_order': 500,
        'max_uses': 100,
        'valid_from': timezone.now(),
        'valid_to': timezone.now() + timedelta(days=90),
    },
    {
        'code': 'FLAT200',
        'type': 'flat',
        'value': 200,
        'min_order': 1500,
        'max_uses': 50,
        'valid_from': timezone.now(),
        'valid_to': timezone.now() + timedelta(days=60),
    },
]

for c_data in coupons_data:
    coupon, created = Coupon.objects.get_or_create(
        code=c_data['code'],
        defaults=c_data
    )
    if created:
        print(f'✅ Coupon: {coupon.code}')

print('\n🎉 Seed data complete!')
