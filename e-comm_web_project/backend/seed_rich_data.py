import os
import sys
import django
from django.core.files import File
from pathlib import Path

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
BASE_DIR = Path(__file__).resolve().parent

print("🧹 Wiping old product data...")
Product.objects.all().delete()
Category.objects.all().delete()
print("✅ Old data cleared.")

# Create superuser
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@aliksha.in', 'admin123')
    print('✅ Superuser created: admin / admin123')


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

cats = {}
for cat_data in categories_data:
    cat, _ = Category.objects.get_or_create(slug=cat_data['slug'], defaults=cat_data)
    cats[cat.slug] = cat
print(f'✅ Created {len(cats)} Categories.')

# Ensure images exist
product_images_dir = BASE_DIR / 'media' / 'products'
image_files = {
    'saree_silk': 'saree_silk_model.png',
    'bandhani_saree': 'bandhani_saree_flatlay.png',
    'cotton_printed': 'cotton_printed_suit.png',
    'cotton_batik': 'cotton_wax_batik.png',
    'designer_dress': 'designer_dress_model.png',
    'bandhani_suit': 'bandhani_suit_material.png',
    'kurti': 'kurti_model.png',
    'dupatta': 'dupatta_flatlay.png',
}

def get_image_path(key):
    path = product_images_dir / image_files.get(key, '')
    return str(path) if path.exists() else None

products_data = [
    # SAREES
    {
        'category_slug': 'sarees', 'name': 'Royal Kanjivaram Pure Silk Saree', 'slug': 'royal-kanjivaram-pure-silk',
        'description': 'Exquisite golden zari woven border on pure silk. Perfect for weddings.',
        'fabric': 'Pure Silk', 'craft': 'Weaving', 'price': 8500, 'discount_percent': 15, 'stock': 12, 'is_featured': True,
        'image_key': 'saree_silk'
    },
    {
        'category_slug': 'sarees', 'name': 'Classic Banarasi Silk Saree', 'slug': 'classic-banarasi-silk',
        'description': 'Luxurious drape woven with intricate floral zari motifs.',
        'fabric': 'Banarasi Silk', 'craft': 'Weaving', 'price': 6500, 'discount_percent': 10, 'stock': 20, 'is_featured': False,
        'image_key': 'saree_silk'
    },

    # BANDHANI SAREES
    {
        'category_slug': 'bandhani-sarees', 'name': 'Gujarati Bandhani Silk Saree', 'slug': 'gujarati-bandhani-silk-saree',
        'description': 'Authentic hand-tied dot pattern from Kutch artisans.',
        'fabric': 'Gaji Silk', 'craft': 'Bandhani', 'price': 4500, 'discount_percent': 20, 'stock': 35, 'is_featured': True,
        'image_key': 'bandhani_saree'
    },
    {
        'category_slug': 'bandhani-sarees', 'name': 'Bridal Red Bandhani Saree', 'slug': 'bridal-red-bandhani',
        'description': 'Heavy zardosi border combined with traditional tie-dye dots.',
        'fabric': 'Georgette', 'craft': 'Bandhani', 'price': 7200, 'discount_percent': 0, 'stock': 8, 'is_featured': False,
        'image_key': 'bandhani_saree'
    },

    # COTTON PRINTED SUIT PIECE
    {
        'category_slug': 'cotton-printed-suit-piece', 'name': 'Ajrakh Block Print Cotton Suit', 'slug': 'ajrakh-block-print',
        'description': 'Natural dyed majestic ajrakh pattern pure cotton suit material. Unstitched 3-piece set.',
        'fabric': 'Pure Cotton', 'craft': 'Ajrakh Print', 'price': 2200, 'discount_percent': 5, 'stock': 50, 'is_featured': True,
        'image_key': 'cotton_printed'
    },
    {
        'category_slug': 'cotton-printed-suit-piece', 'name': 'Kalamkari Floral Suit Material', 'slug': 'kalamkari-floral-suit',
        'description': 'Beautiful hand-drawn style Kalamkari motifs on breathable soft cotton.',
        'fabric': 'Soft Cotton', 'craft': 'Kalamkari', 'price': 1850, 'discount_percent': 10, 'stock': 40, 'is_featured': False,
        'image_key': 'cotton_printed'
    },

    # COTTON WAX BATIK
    {
        'category_slug': 'cotton-wax-batik', 'name': 'Premium Indigo Wax Batik Suit', 'slug': 'premium-indigo-wax-batik',
        'description': 'Handcrafted wax resist dyeing resulting in spectacular cracked patterns on deep indigo.',
        'fabric': 'Cotton', 'craft': 'Batik', 'price': 1950, 'discount_percent': 0, 'stock': 30, 'is_featured': True,
        'image_key': 'cotton_batik'
    },

    # DESIGNER WORK DRESSES
    {
        'category_slug': 'designer-work-dresses', 'name': 'Embroidered Zari Anarkali Suit', 'slug': 'embroidered-zari-anarkali',
        'description': 'Heavy party-wear designer suit with intricate golden zari and sequence embroidery.',
        'fabric': 'Georgette/Silk', 'craft': 'Zari Embroidery', 'price': 8900, 'discount_percent': 25, 'stock': 15, 'is_featured': True,
        'image_key': 'designer_dress'
    },

    # ORIGINAL BANDHANI SUIT MATERIALS
    {
        'category_slug': 'original-bandhani-suit-materials', 'name': 'Premium Hand-tied Bandhani Suit', 'slug': 'premium-bandhani-suit',
        'description': 'Pure cotton three-piece suit material with ultra-fine bandhani tying.',
        'fabric': 'Cotton', 'craft': 'Bandhani', 'price': 2500, 'discount_percent': 10, 'stock': 25, 'is_featured': True,
        'image_key': 'bandhani_suit'
    },

    # READY MADE SUIT PIECES & KURTIS
    {
        'category_slug': 'ready-made-suit-pieces-kurtis', 'name': 'Elegant Office Wear Straight Kurti', 'slug': 'elegant-office-kurti',
        'description': 'Minimalist everyday cotton kurti with delicate thread work. Highly comfortable.',
        'fabric': 'Cotton', 'craft': 'Thread Work', 'price': 1200, 'discount_percent': 15, 'stock': 60, 'is_featured': True,
        'image_key': 'kurti'
    },
    {
        'category_slug': 'ready-made-suit-pieces-kurtis', 'name': 'Floral Printed Summer Kurti', 'slug': 'floral-summer-kurti',
        'description': 'Vibrant floral digital print kurti perfect for casual summer outings.',
        'fabric': 'Rayon', 'craft': 'Digital Print', 'price': 999, 'discount_percent': 5, 'stock': 45, 'is_featured': False,
        'image_key': 'kurti'
    },

    # SINGLE SUIT PIECES
    {
        'category_slug': 'single-suit-pieces', 'name': 'Heavy Zari Border Gaji Silk Dupatta', 'slug': 'heavy-gaji-silk-dupatta',
        'description': 'Standalone luxurious heavy dupatta to pair with your plain kurtis for an instant party look.',
        'fabric': 'Gaji Silk', 'craft': 'Hand Embroidery', 'price': 3400, 'discount_percent': 0, 'stock': 18, 'is_featured': True,
        'image_key': 'dupatta'
    },
]

print("Adding products and assigning AI generated images...")
count = 0
for p_data in products_data:
    image_key = p_data.pop('image_key')
    category_slug = p_data.pop('category_slug')
    p_data['category'] = cats[category_slug]
    
    product, created = Product.objects.get_or_create(slug=p_data['slug'], defaults=p_data)
    
    if created:
        count += 1
        img_path = get_image_path(image_key)
        if img_path:
            with open(img_path, 'rb') as fp:
                img_name = os.path.basename(img_path)
                ProductImage.objects.create(
                    product=product,
                    is_primary=True,
                    image=File(fp, name=img_name)
                )

print(f"✅ Successfully seeded {count} stunning new products with images!")

print('\n🎉 Database Seed Complete! Ready for Presentation. 🎉')
