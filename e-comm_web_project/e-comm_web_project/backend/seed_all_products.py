"""
Aliksha — Full Product Seed Script
Populates 40+ products across all 8 categories with unique images.
Run: python seed_all_products.py
"""
import os, sys, django
from django.core.files import File
from pathlib import Path

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
sys.path.insert(0, os.path.dirname(__file__))
django.setup()

from django.contrib.auth import get_user_model
from apps.products.models import Category, Product, ProductImage

User = get_user_model()
BASE_DIR = Path(__file__).resolve().parent
IMG_DIR  = BASE_DIR / 'media' / 'products'

# ─── Clean slate ──────────────────────────────────────────────
print("🧹 Clearing old product data...")
ProductImage.objects.all().delete()
Product.objects.all().delete()
Category.objects.all().delete()
print("✅ Cleared.")

# ─── Admin user ───────────────────────────────────────────────
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@aliksha.in', 'admin123')
    print('✅ Superuser: admin / admin123')

if not User.objects.filter(username='testuser123').exists():
    u = User.objects.create_user('testuser123', 'test@example.com', 'password123')
    print('✅ Test user: testuser123 / password123')

# ─── Categories ───────────────────────────────────────────────
CATS_DATA = [
    {'name': 'Sarees',                        'slug': 'sarees',                        'subcategory': '',          'order': 1},
    {'name': 'Bandhani Sarees',               'slug': 'bandhani-sarees',               'subcategory': 'Bandhani',  'order': 2},
    {'name': 'Cotton Printed Suit Piece',     'slug': 'cotton-printed-suit-piece',     'subcategory': '',          'order': 3},
    {'name': 'Cotton Wax Batik',              'slug': 'cotton-wax-batik',              'subcategory': 'Batik',     'order': 4},
    {'name': 'Designer Work Dresses',         'slug': 'designer-work-dresses',         'subcategory': '',          'order': 5},
    {'name': 'Original Bandhani Suit Materials','slug': 'original-bandhani-suit-materials','subcategory': 'Bandhani','order': 6},
    {'name': 'Ready Made Suit Pieces & Kurtis','slug': 'ready-made-suit-pieces-kurtis','subcategory': '',          'order': 7},
    {'name': 'Single Suit Pieces',            'slug': 'single-suit-pieces',            'subcategory': '',          'order': 8},
]
cats = {}
for d in CATS_DATA:
    c, _ = Category.objects.get_or_create(slug=d['slug'], defaults=d)
    cats[c.slug] = c
print(f"✅ {len(cats)} categories ready.")

# ─── Image map ────────────────────────────────────────────────
# Maps a short key → filename in media/products/
IMG = {
    'saree_silk':        'saree_silk_model.png',
    'saree_yellow':      'silk_yellow_saree.png',
    'bandhani_flatlay':  'bandhani_saree_flatlay.png',
    'bandhani_red':      'bandhani_red_saree.png',
    'bandhani_green':    'bandhani_green_saree.png',
    'cotton_printed':    'cotton_printed_suit.png',
    'ajrakh_blue':       'ajrakh_blue_suit.png',
    'batik_craft':       'cotton_wax_batik.png',
    'batik_green':       'batik_green_suit.png',
    'designer_dress':    'designer_dress_model.png',
    'anarkali_gold':     'anarkali_gold_dress.png',
    'sharara_pink':      'sharara_set_pink.png',
    'bandhani_suit':     'bandhani_suit_material.png',
    'kurti_model':       'kurti_model.png',
    'kurti_blue':        'kurti_blue_printed.png',
    'dupatta':           'dupatta_flatlay.png',
    'dupatta_orange':    'dupatta_orange_embr.png',
}

def img_path(key):
    p = IMG_DIR / IMG.get(key, '')
    return str(p) if p.exists() else None

# ─── Products ─────────────────────────────────────────────────
# Format: (category_slug, name, slug, fabric, craft, price, discount, stock, featured, img_key, description)
PRODUCTS = [

    # ── SAREES (8 products) ──────────────────────────────────
    ('sarees', 'Royal Kanjivaram Pure Silk Saree', 'royal-kanjivaram-pure-silk',
     'Pure Silk', 'Weaving', 8500, 15, 12, True, 'saree_silk',
     'Exquisite golden zari woven border on pure silk. Perfect for weddings and festive occasions.'),

    ('sarees', 'Classic Banarasi Silk Saree', 'classic-banarasi-silk',
     'Banarasi Silk', 'Weaving', 6500, 10, 20, False, 'saree_silk',
     'Luxurious drape woven with intricate floral zari motifs. A timeless heirloom piece.'),

    ('sarees', 'Golden Yellow Kanjivaram Saree', 'golden-yellow-kanjivaram',
     'Pure Silk', 'Weaving', 9200, 12, 8, True, 'saree_yellow',
     'Radiant golden yellow Kanjivaram with rich red border and temple motifs in pure silk.'),

    ('sarees', 'Chiffon Party Wear Saree', 'chiffon-party-wear',
     'Chiffon', 'Sequence Work', 3200, 20, 30, False, 'saree_silk',
     'Lightweight chiffon party saree with all-over floral sequence embroidery.'),

    ('sarees', 'Linen Handloom Saree', 'linen-handloom-saree',
     'Linen', 'Handloom', 2800, 5, 25, False, 'saree_silk',
     'Natural linen saree handwoven by Bengal weavers. Breathable and elegant.'),

    ('sarees', 'Mysore Crepe Silk Saree', 'mysore-crepe-silk',
     'Crepe Silk', 'Weaving', 4200, 8, 18, False, 'saree_yellow',
     'Soft Mysore crepe silk with delicate gold border. A classic for office and festive wear.'),

    ('sarees', 'Organza Mirror Work Saree', 'organza-mirror-work',
     'Organza', 'Mirror Work', 5500, 18, 14, True, 'saree_silk',
     'Sheer organza saree with hand-stitched mirror work and contrast border.'),

    ('sarees', 'Patola Silk Ikat Saree', 'patola-silk-ikat',
     'Patola Silk', 'Ikat Weave', 11500, 0, 6, True, 'saree_yellow',
     'Authentic double ikat Patola from Patan, Gujarat. A collector\'s masterpiece.'),

    # ── BANDHANI SAREES (7 products) ─────────────────────────
    ('bandhani-sarees', 'Gujarati Bandhani Silk Saree', 'gujarati-bandhani-silk-saree',
     'Gaji Silk', 'Bandhani', 4500, 20, 35, True, 'bandhani_flatlay',
     'Authentic hand-tied dot pattern from Kutch artisans. Traditional and vibrant.'),

    ('bandhani-sarees', 'Bridal Red Bandhani Saree', 'bridal-red-bandhani',
     'Gaji Silk', 'Bandhani', 7200, 0, 8, True, 'bandhani_red',
     'Deep red Bandhani with heavy golden zari border. The quintessential bridal saree.'),

    ('bandhani-sarees', 'Turquoise Bandhani Silk Saree', 'turquoise-bandhani-silk',
     'Gaji Silk', 'Bandhani', 5100, 15, 22, True, 'bandhani_green',
     'Striking turquoise green Bandhani with golden border. Perfect for festivals.'),

    ('bandhani-sarees', 'Multicolour Bandhani Georgette Saree', 'multicolour-bandhani-georgette',
     'Georgette', 'Bandhani', 3800, 10, 40, False, 'bandhani_flatlay',
     'Cheerful multicolour Bandhani on light georgette. Easy drape and comfortable.'),

    ('bandhani-sarees', 'Navy Blue Bandhani Saree', 'navy-blue-bandhani',
     'Gaji Silk', 'Bandhani', 4200, 5, 18, False, 'bandhani_red',
     'Midnight navy blue with intricate Bandhani dot patterns and gold border.'),

    ('bandhani-sarees', 'Royal Purple Bandhani Saree', 'royal-purple-bandhani',
     'Gaji Silk', 'Bandhani', 4800, 12, 15, False, 'bandhani_green',
     'Rich royal purple Bandhani saree perfect for reception and wedding functions.'),

    ('bandhani-sarees', 'Yellow Kutchi Bandhani Saree', 'yellow-kutchi-bandhani',
     'Gaji Silk', 'Bandhani', 3900, 8, 28, False, 'bandhani_flatlay',
     'Traditional yellow Bandhani with Kutchi dots pattern and contrast dupatta edge.'),

    # ── COTTON PRINTED SUIT PIECE (6 products) ────────────────
    ('cotton-printed-suit-piece', 'Ajrakh Block Print Cotton Suit', 'ajrakh-block-print',
     'Pure Cotton', 'Ajrakh Print', 2200, 5, 50, True, 'cotton_printed',
     'Natural-dye majestic Ajrakh pattern on pure cotton. Unstitched 3-piece set.'),

    ('cotton-printed-suit-piece', 'Ajrakh Navy Blue Suit Material', 'ajrakh-navy-blue-suit',
     'Pure Cotton', 'Ajrakh Print', 2400, 8, 35, True, 'ajrakh_blue',
     'Deep navy blue Ajrakh block print 3-piece unstitched suit. Traditional and modern.'),

    ('cotton-printed-suit-piece', 'Kalamkari Floral Suit Material', 'kalamkari-floral-suit',
     'Soft Cotton', 'Kalamkari', 1850, 10, 40, False, 'cotton_printed',
     'Beautiful hand-drawn style Kalamkari motifs on breathable soft cotton.'),

    ('cotton-printed-suit-piece', 'Sanganeri Block Print Suit', 'sanganeri-block-print',
     'Mulmul Cotton', 'Block Print', 1600, 0, 55, False, 'ajrakh_blue',
     'Jaipur Sanganeri block print in floral motifs on fine mulmul cotton.'),

    ('cotton-printed-suit-piece', 'Geometric Dabu Print Suit', 'geometric-dabu-print',
     'Cotton', 'Dabu Print', 1950, 12, 30, False, 'cotton_printed',
     'Mud-resist Dabu print with geometric patterns typical of Rajasthan folk art.'),

    ('cotton-printed-suit-piece', 'Madhubani Art Print Suit', 'madhubani-art-print',
     'Linen Cotton', 'Madhubani Print', 2100, 0, 25, True, 'ajrakh_blue',
     'Bihar\'s folk Madhubani art printed digitally on fine linen-cotton blend.'),

    # ── COTTON WAX BATIK (5 products) ────────────────────────
    ('cotton-wax-batik', 'Premium Indigo Wax Batik Suit', 'premium-indigo-wax-batik',
     'Cotton', 'Batik', 1950, 0, 30, True, 'batik_craft',
     'Handcrafted wax resist dyeing resulting in spectacular cracked patterns on deep indigo.'),

    ('cotton-wax-batik', 'Teal Green Wax Batik Suit', 'teal-green-wax-batik',
     'Cotton', 'Batik', 2100, 8, 22, True, 'batik_green',
     'Earthy teal Batik suit with cracked wax patterns. A unique artisan creation.'),

    ('cotton-wax-batik', 'Mustard Yellow Batik Suit', 'mustard-yellow-batik',
     'Cotton', 'Batik', 1800, 5, 28, False, 'batik_craft',
     'Warm mustard yellow Batik with abstract resist-dye patterns.'),

    ('cotton-wax-batik', 'Rust Orange Batik Fabric', 'rust-orange-batik',
     'Cotton', 'Batik', 1700, 0, 35, False, 'batik_green',
     'Earthy rust orange wax Batik. Perfect for casual and resort wear.'),

    ('cotton-wax-batik', 'Black & White Batik Suit Material', 'black-white-batik',
     'Cotton', 'Batik', 1650, 10, 40, False, 'batik_craft',
     'Classic monochrome Batik with geometric wax-resist patterns.'),

    # ── DESIGNER WORK DRESSES (5 products) ───────────────────
    ('designer-work-dresses', 'Embroidered Zari Anarkali Suit', 'embroidered-zari-anarkali',
     'Georgette/Silk', 'Zari Embroidery', 8900, 25, 15, True, 'designer_dress',
     'Heavy party-wear designer suit with intricate golden zari and sequence embroidery.'),

    ('designer-work-dresses', 'Gold Anarkali Designer Dress', 'gold-anarkali-designer',
     'Net/Silk', 'Zari Work', 10500, 15, 10, True, 'anarkali_gold',
     'Regal gold and maroon net anarkali with heavy zari work. Ideal for weddings.'),

    ('designer-work-dresses', 'Mirror Work Lehenga Set', 'mirror-work-lehenga',
     'Raw Silk', 'Mirror Embroidery', 12500, 20, 8, True, 'designer_dress',
     'Hand-stitched mirror work lehenga with matching dupatta and blouse piece.'),

    ('designer-work-dresses', 'Chikankari Lucknowi Suit', 'chikankari-lucknowi',
     'Georgette', 'Chikankari', 5200, 10, 20, False, 'anarkali_gold',
     'Authentic hand-embroidered Lucknowi Chikankari on light georgette. Elegant and timeless.'),

    ('designer-work-dresses', 'Thread Embroidery Sharara Set', 'thread-embroidery-sharara',
     'Georgette', 'Thread Embroidery', 7800, 0, 12, False, 'sharara_pink',
     'Elegant sharara set with fine thread embroidery and matching dupatta.'),

    # ── ORIGINAL BANDHANI SUIT MATERIALS (5 products) ─────────
    ('original-bandhani-suit-materials', 'Premium Hand-tied Bandhani Suit', 'premium-bandhani-suit',
     'Cotton', 'Bandhani', 2500, 10, 25, True, 'bandhani_suit',
     'Pure cotton 3-piece unstitched suit material with ultra-fine Bandhani tying.'),

    ('original-bandhani-suit-materials', 'Silk Bandhani Suit Material', 'silk-bandhani-suit',
     'Gaji Silk', 'Bandhani', 3800, 5, 18, True, 'bandhani_suit',
     'Premium Gaji silk Bandhani suit material with rainbow tie-dye effect.'),

    ('original-bandhani-suit-materials', 'Cotton Kurta Bandhani Fabric', 'cotton-kurta-bandhani',
     'Cotton', 'Bandhani', 1900, 0, 30, False, 'bandhani_suit',
     'Single-piece Bandhani cotton kurta fabric. An everyday ethnic staple.'),

    ('original-bandhani-suit-materials', 'Muslin Bandhani Suit Set', 'muslin-bandhani-suit',
     'Muslin', 'Bandhani', 2200, 8, 22, False, 'bandhani_suit',
     'Soft muslin Bandhani suit material in pastel shades. Lightweight and breezy.'),

    ('original-bandhani-suit-materials', 'Lehariya Bandhani Suit Material', 'lehariya-bandhani-suit',
     'Georgette', 'Lehariya Bandhani', 2800, 12, 20, False, 'bandhani_suit',
     'Wave-pattern Lehariya Bandhani on georgette. A Rajasthani classic made in Jetpur.'),

    # ── READY MADE SUIT PIECES & KURTIS (6 products) ──────────
    ('ready-made-suit-pieces-kurtis', 'Elegant Office Wear Straight Kurti', 'elegant-office-kurti',
     'Cotton', 'Thread Work', 1200, 15, 60, True, 'kurti_model',
     'Minimalist everyday cotton kurti with delicate thread work. Comfortable for long hours.'),

    ('ready-made-suit-pieces-kurtis', 'Floral Printed Summer Kurti', 'floral-summer-kurti',
     'Rayon', 'Digital Print', 999, 5, 45, False, 'kurti_model',
     'Vibrant floral digital print kurti perfect for casual summer outings.'),

    ('ready-made-suit-pieces-kurtis', 'Block Print A-Line Kurti', 'block-print-aline-kurti',
     'Cotton', 'Block Print', 1100, 10, 50, False, 'kurti_blue',
     'Jaipur block print A-line kurti in navy and white. Goes well with palazzos.'),

    ('ready-made-suit-pieces-kurtis', 'Embroidered Anarkali Kurti', 'embroidered-anarkali-kurti',
     'Rayon', 'Embroidery', 1800, 20, 30, True, 'kurti_model',
     'Flared anarkali style kurti with yoke embroidery and side slits. Festive and graceful.'),

    ('ready-made-suit-pieces-kurtis', 'Sharara Set Ready Made', 'sharara-set-ready-made',
     'Georgette', 'Thread Work', 2400, 0, 20, True, 'sharara_pink',
     'Stitched sharara suit set ready to wear. Perfect for functions and family events.'),

    ('ready-made-suit-pieces-kurtis', 'Straight Cut Kurta with Palazzo', 'straight-kurta-palazzo',
     'Cotton Blend', 'Digital Print', 1550, 8, 35, False, 'kurti_blue',
     'Coordinated set: straight printed kurta with matching flared palazzo pants.'),

    # ── SINGLE SUIT PIECES (5 products) ───────────────────────
    ('single-suit-pieces', 'Heavy Zari Border Gaji Silk Dupatta', 'heavy-gaji-silk-dupatta',
     'Gaji Silk', 'Hand Embroidery', 3400, 0, 18, True, 'dupatta',
     'Luxurious heavy dupatta to pair with plain kurtis for an instant party look.'),

    ('single-suit-pieces', 'Orange Mirror Work Dupatta', 'orange-mirror-dupatta',
     'Gaji Silk', 'Mirror Embroidery', 2800, 10, 25, True, 'dupatta_orange',
     'Vibrant orange dupatta with intricate mirror and zari work on Gaji silk.'),

    ('single-suit-pieces', 'Cotton Suit Piece with Dupatta', 'cotton-suit-piece-dupatta',
     'Cotton', 'Block Print', 1400, 5, 40, False, 'dupatta',
     'Block printed cotton suit top piece with matching dupatta. Unstitched.'),

    ('single-suit-pieces', 'Embroidered Lawn Suit Piece', 'embroidered-lawn-suit',
     'Lawn Cotton', 'Thread Embroidery', 1650, 0, 30, False, 'dupatta_orange',
     'Fine lawn cotton with thread embroidery on yoke and hem. Summer-ready fabric.'),

    ('single-suit-pieces', 'Mangalgiri Cotton Kurta Piece', 'mangalgiri-cotton-kurta',
     'Mangalgiri Cotton', 'Handloom', 1200, 8, 35, False, 'dupatta',
     'Andhra\'s Mangalgiri handloom cotton. Classic temple border in crisp weave.'),
]

# ─── Insert products ──────────────────────────────────────────
print(f"\n📦 Seeding {len(PRODUCTS)} products...")
created_count = 0

for (cat_slug, name, slug, fabric, craft, price, discount, stock, featured, img_key, desc) in PRODUCTS:
    p, created = Product.objects.get_or_create(
        slug=slug,
        defaults={
            'category':         cats[cat_slug],
            'name':             name,
            'description':      desc,
            'fabric':           fabric,
            'craft':            craft,
            'price':            price,
            'discount_percent': discount,
            'stock':            stock,
            'is_featured':      featured,
            'is_active':        True,
        }
    )
    if created:
        created_count += 1
        ip = img_path(img_key)
        if ip:
            with open(ip, 'rb') as f:
                ProductImage.objects.create(
                    product=p,
                    is_primary=True,
                    image=File(f, name=os.path.basename(ip))
                )

print(f"\n🎉 Seeded {created_count} products across {len(cats)} categories!")
print("\n📊 Summary:")
for slug, cat in cats.items():
    cnt = Product.objects.filter(category=cat).count()
    print(f"   {cat.name:<40} → {cnt} products")

print('\n✅ Done! Run the frontend and login to see your full catalog.')
