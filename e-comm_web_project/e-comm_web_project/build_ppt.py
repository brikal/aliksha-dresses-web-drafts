"""
Aliksha E-Commerce — Enhanced Presentation Generator v2
Fonts: Georgia (headings, like Playfair Display) | Calibri (body, like DM Sans)
Colors: #1c9687 Teal | #fbbe1f Gold | #FFFFFF | #111827 Dark Navy
"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN

TEAL   = RGBColor(0x1c, 0x96, 0x87)
GOLD   = RGBColor(0xfb, 0xbe, 0x1f)
WHITE  = RGBColor(0xFF, 0xFF, 0xFF)
DARK   = RGBColor(0x11, 0x18, 0x27)
LTEAL  = RGBColor(0xF0, 0xFA, 0xF8)
RED    = RGBColor(0xCC, 0x33, 0x33)
GREEN  = RGBColor(0x22, 0x8B, 0x22)
GRAY   = RGBColor(0x55, 0x55, 0x55)

DISPLAY = "Georgia"       # closest PPT-available font to Playfair Display
BODY    = "Calibri"       # closest to DM Sans
MONO    = "Courier New"

prs = Presentation()
prs.slide_width  = Inches(13.33)
prs.slide_height = Inches(7.5)
BL = prs.slide_layouts[6]

# ── Helpers ──────────────────────────────────────────────────────────────────

def rect(slide, l, t, w, h, rgb):
    shp = slide.shapes.add_shape(1, Inches(l), Inches(t), Inches(w), Inches(h))
    shp.fill.solid(); shp.fill.fore_color.rgb = rgb
    shp.line.fill.background(); return shp

def txt(slide, text, l, t, w, h,
        sz=18, bold=False, italic=False, color=DARK,
        align=PP_ALIGN.LEFT, font=BODY):
    tb = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]; p.alignment = align
    r = p.add_run(); r.text = text
    r.font.size = Pt(sz); r.font.bold = bold; r.font.italic = italic
    r.font.color.rgb = color; r.font.name = font

def header(slide, title, sub=""):
    rect(slide, 0, 0, 13.33, 1.3, TEAL)
    txt(slide, title, 0.4, 0.08, 11, 0.75,
        sz=34, bold=True, color=WHITE, font=DISPLAY)
    if sub:
        txt(slide, sub, 0.4, 0.82, 11, 0.42,
            sz=14, color=GOLD, italic=True, font=BODY)

def footer(slide, n):
    rect(slide, 0, 7.18, 13.33, 0.32, TEAL)
    txt(slide, "Department of Computer Science  ·  Gujarat University  ·  MCA Semester 4",
        0.2, 7.18, 12, 0.32, sz=9, color=WHITE, align=PP_ALIGN.CENTER)
    txt(slide, str(n), 12.9, 7.18, 0.38, 0.32,
        sz=9, bold=True, color=GOLD, align=PP_ALIGN.RIGHT)

def card(slide, l, t, w, h, bg=WHITE, stripe=TEAL, stripe_w=0.12):
    rect(slide, l, t, w, h, bg)
    rect(slide, l, t, stripe_w, h, stripe)

def bullets(slide, items, l, t, w, h, sz=15, color=DARK):
    tb = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = True
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = f"▸  {item}"
        p.font.size = Pt(sz); p.font.color.rgb = color
        p.font.name = BODY; p.space_after = Pt(5)

def stat_box(slide, num, label, l, t, w=2.0, h=1.6):
    rect(slide, l, t, w, h, TEAL)
    txt(slide, num, l, t+0.1, w, 0.78, sz=32, bold=True,
        color=GOLD, align=PP_ALIGN.CENTER, font=DISPLAY)
    txt(slide, label, l, t+0.9, w, 0.65, sz=11,
        color=WHITE, align=PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 1 — TITLE
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, TEAL)
rect(s, 0, 5.9, 13.33, 0.15, GOLD)
rect(s, 1.5, 0.85, 10.33, 4.75, WHITE)
rect(s, 1.5, 0.85, 0.18, 4.75, GOLD)

txt(s, "ALIKSHA", 1.85, 1.0, 9.5, 1.0,
    sz=56, bold=True, color=TEAL, font=DISPLAY)
txt(s, "Handcrafted Ethnic Wear  —  Full-Stack E-Commerce Platform",
    1.85, 2.0, 9.5, 0.55, sz=16, italic=True, color=DARK)
rect(s, 1.85, 2.65, 9.3, 0.05, GOLD)

txt(s, "Presented by:", 1.85, 2.78, 5, 0.38, sz=13, bold=True, color=DARK)
txt(s, "Madhavsinh  ·  Viral  ·  Dev  ·  Krish", 1.85, 3.14, 9.3, 0.38, sz=15, color=TEAL)
txt(s, "Under the Guidance of:", 1.85, 3.6, 5, 0.36, sz=13, bold=True, color=DARK)
txt(s, "Ms. Priti Tilwani", 1.85, 3.94, 5, 0.36, sz=14, color=TEAL)
txt(s, "Department of Computer Science  |  Gujarat University  |  MCA — Semester 4",
    1.85, 4.44, 9.3, 0.35, sz=12, color=DARK)

txt(s, "Django REST Framework  ·  React + Vite  ·  Tailwind CSS v4  ·  SQLite",
    0, 6.12, 13.33, 0.52, sz=13, bold=True, color=GOLD, align=PP_ALIGN.CENTER)
txt(s, "Department of Computer Science  ·  Gujarat University",
    0, 6.65, 13.33, 0.4, sz=11, color=WHITE, align=PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 2 — INSPIRATION & MARKET CONTEXT
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "The Inspiration", "Real market gap — validated by existing platforms")
footer(s, 2)

txt(s, "Inspired by", 0.4, 1.4, 3, 0.4, sz=13, bold=True, color=GRAY)
platforms = [
    ("Suta.in", "₹200 Cr+ revenue, handloom sarees online"),
    ("Craftsvilla", "First Indian ethnic wear e-commerce, acquired by Limeroad"),
    ("Jaypore", "Premium Indian crafts, sold to Aditya Birla Group"),
    ("ONDC",    "Govt. of India open network — digitising small artisan sellers"),
]
for i, (name, note) in enumerate(platforms):
    lx = 0.35 + i * 3.24; ty = 1.88
    rect(s, lx, ty, 3.08, 1.32, WHITE)
    rect(s, lx, ty, 3.08, 0.08, GOLD)
    txt(s, name, lx+0.15, ty+0.15, 2.8, 0.42, sz=16, bold=True, color=TEAL, font=DISPLAY)
    txt(s, note, lx+0.15, ty+0.6, 2.8, 0.62, sz=11, color=DARK)

txt(s, "The Gap We Identified", 0.4, 3.38, 10, 0.42, sz=15, bold=True, color=TEAL)
gap_items = [
    "Jetpur (Gujarat) is India's largest synthetic fabric hub — 0 official e-commerce store",
    "Wholesale buyers (boutiques, retailers) have no direct digital channel to Jetpur artisans",
    "Existing platforms (Meesho, Myntra) take 20–35% commission — artisans lose margin",
    "No platform offers craft-type filtering (Ajrakh · Bandhani · Batik · Embroidery)",
]
bullets(s, gap_items, 0.4, 3.85, 12.5, 2.8, sz=15)

rect(s, 0.35, 6.58, 12.63, 0.48, WHITE)
rect(s, 0.35, 6.58, 0.12, 0.48, GOLD)
txt(s, "Aliksha = Direct-to-Consumer (D2C) platform for Jetpur artisans — zero commission, full ownership",
    0.55, 6.63, 12.1, 0.38, sz=13, bold=True, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 3 — AGENDA
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Agenda", "What we will cover today")
footer(s, 3)

agenda = [
    ("01","Problem Statement"),("02","Project Overview"),
    ("03","Technology Stack"),("04","System Architecture"),
    ("05","Core Features — Shop & Cart"),("06","Wishlist & Account"),
    ("07","REST API Design"),("08","Database Design"),
    ("09","Security & Auth"),("10","Demo Flow"),
    ("11","Inspiration & References"),("12","Limitations & Future"),
]
for i, (num, title) in enumerate(agenda):
    col = i % 3; row = i // 3
    lx = 0.3 + col * 4.36; ty = 1.42 + row * 1.42
    rect(s, lx, ty, 4.18, 1.28, WHITE)
    rect(s, lx, ty, 0.58, 1.28, TEAL)
    txt(s, num, lx+0.04, ty+0.32, 0.55, 0.55,
        sz=18, bold=True, color=WHITE, align=PP_ALIGN.CENTER, font=DISPLAY)
    txt(s, title, lx+0.72, ty+0.38, 3.3, 0.55, sz=15, bold=True, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 4 — PROBLEM STATEMENT
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Problem Statement", "Challenges in Indian ethnic wear retail")
footer(s, 4)

problems = [
    ("No Digital Store",     "Jetpur sellers operate via WhatsApp only"),
    ("No Wholesale Portal",  "Bulk buyers negotiate informally — no pricing transparency"),
    ("Poor Discovery",       "No craft-type filters — Ajrakh, Bandhani, Batik hidden"),
    ("No Cart / Checkout",   "Every transaction is manual, slow, error-prone"),
    ("No Customer Accounts", "No order history, wishlist, or saved addresses"),
    ("No Admin Visibility",  "Sales, stock, revenue — all tracked on paper or memory"),
]
for i, (title, body) in enumerate(problems):
    col = i % 3; row = i // 3
    lx = 0.28 + col * 4.36; ty = 1.42 + row * 2.7
    rect(s, lx, ty, 4.16, 2.52, WHITE)
    rect(s, lx, ty, 4.16, 0.12, GOLD)
    txt(s, title, lx+0.2, ty+0.22, 3.8, 0.48, sz=15, bold=True, color=DARK)
    txt(s, body,  lx+0.2, ty+0.78, 3.8, 1.5,  sz=13, color=GRAY, italic=True)

# ═══════════════════════════════════════════════════════════════
# SLIDE 5 — PROJECT OVERVIEW
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Project Overview", "Aliksha — Direct-to-Consumer Ethnic Wear Platform")
footer(s, 5)

rect(s, 0.35, 1.38, 12.63, 1.1, WHITE)
rect(s, 0.35, 1.38, 0.14, 1.1, GOLD)
txt(s,
    "A production-ready full-stack e-commerce platform for Jetpur artisans to sell handcrafted "
    "Sarees, Bandhani, Batik, Ajrakh, Kurtis & Dress Materials directly to customers — "
    "with a dedicated wholesale portal for bulk buyers.",
    0.6, 1.44, 12.0, 1.0, sz=15, color=DARK)

stats = [("8","Categories"), ("12+","Products"), ("5","Django Apps"),
         ("15+","API Endpoints"), ("3","User Roles"), ("₹0","Infra Cost")]
for i, (num, label) in enumerate(stats):
    stat_box(s, num, label, 0.35 + i*2.16, 2.64)

meta = [
    ("Type",      "Full-Stack SPA + REST API"),
    ("Users",     "Retail customers  ·  Wholesale buyers  ·  Admin"),
    ("Problem",   "Manual ethnic wear selling → Fully digital D2C platform"),
    ("Deploy",    "Vercel (Frontend)  +  Render (Backend)  +  PostgreSQL"),
]
for i, (k, v) in enumerate(meta):
    ty = 4.4 + i*0.5
    rect(s, 0.35, ty, 2.3, 0.44, TEAL)
    txt(s, k, 0.45, ty+0.07, 2.1, 0.32, sz=12, bold=True, color=WHITE)
    txt(s, v, 2.78, ty+0.07, 10.0, 0.32, sz=13, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 6 — TECHNOLOGY STACK
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Technology Stack", "Every tool chosen for a reason — all free, all production-grade")
footer(s, 6)

cols = [
    ("Backend", TEAL, [
        "Django 4.x  — Web framework & ORM",
        "Django REST Framework  — REST APIs",
        "SimpleJWT  — Token authentication",
        "django-cors-headers  — CORS control",
        "Pillow  — Image upload & processing",
        "SQLite (dev) / PostgreSQL (prod)",
    ]),
    ("Frontend", GOLD, [
        "React 18 + Vite  — SPA framework",
        "Tailwind CSS v4  — Utility styling",
        "Zustand  — Global state management",
        "React Router v6  — Client routing",
        "Axios  — HTTP API client",
        "Lucide React  — Icons",
        "React Hot Toast  — Notifications",
    ]),
    ("Dev & Ops", DARK, [
        "Git + GitHub  — Version control",
        "Postman  — API testing",
        "python-decouple  — .env secrets",
        "Vercel  — Frontend deployment",
        "Render  — Backend deployment",
        "GitHub Actions  — CI/CD pipeline",
    ]),
]
for i, (title, color, items) in enumerate(cols):
    lx = 0.28 + i * 4.36; ty = 1.38
    rect(s, lx, ty, 4.16, 5.68, WHITE)
    rect(s, lx, ty, 4.16, 0.55, color)
    txt(s, title, lx+0.18, ty+0.1, 3.8, 0.4, sz=18, bold=True, color=WHITE, font=DISPLAY)
    for j, item in enumerate(items):
        ity = ty + 0.68 + j * 0.8
        rect(s, lx+0.12, ity, 3.94, 0.68, LTEAL)
        txt(s, item, lx+0.26, ity+0.12, 3.7, 0.45, sz=13, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 7 — SYSTEM ARCHITECTURE
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "System Architecture", "SPA + REST API — full separation of concerns")
footer(s, 7)

layers = [
    (GOLD,  "Presentation Layer",  "React 18 · Vite · Tailwind CSS v4 · Zustand · React Router",
     "Single Page App — never reloads. Hosted on Vercel CDN-edge."),
    (TEAL,  "Application Layer",   "Django · DRF ViewSets · SimpleJWT · CORS · Middleware",
     "All business logic. REST endpoints return JSON. Hosted on Render."),
    (DARK,  "Data Layer",          "Django ORM · SQLite / PostgreSQL · Pillow (media)",
     "Products, users, orders, cart, wishlist all persisted here."),
]
for i, (color, title, tech, desc) in enumerate(layers):
    ty = 1.42 + i * 1.82
    rect(s, 0.35, ty, 12.63, 1.68, WHITE)
    rect(s, 0.35, ty, 0.16, 1.68, color)
    txt(s, title, 0.62, ty+0.1, 3.8, 0.48, sz=16, bold=True, color=color, font=DISPLAY)
    txt(s, tech,  0.62, ty+0.62, 10, 0.45, sz=14, bold=True, color=DARK)
    txt(s, desc,  0.62, ty+1.12, 11.8, 0.42, sz=12, italic=True, color=GRAY)
    rect(s, 12.5, ty+0.55, 0.45, 0.6, color)
    txt(s, str(i+1), 12.5, ty+0.58, 0.45, 0.5,
        sz=18, bold=True, color=WHITE, align=PP_ALIGN.CENTER, font=DISPLAY)

rect(s, 0.35, 6.92, 12.63, 0.06, GOLD)
txt(s, "Frontend ↔ Backend communicate exclusively via REST API (/api/*) — fully decoupled, independently deployable",
    0.35, 6.62, 12.63, 0.4, sz=12, italic=True, color=DARK, align=PP_ALIGN.CENTER)

# ═══════════════════════════════════════════════════════════════
# SLIDE 8 — CORE FEATURES
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Core Features", "Complete shopping experience")
footer(s, 8)

feats = [
    ("🛍  Product Catalogue", [
        "Responsive card grid — image, craft tag, price, discount badge",
        "Filter by craft: Ajrakh · Bandhani · Batik · Embroidery · Zari Work",
        "Price range filter + Sort (Newest / Price ↑↓)",
        "Real-time search — no page reload",
    ]),
    ("📦  Product Detail Page", [
        "Multi-image gallery, full description, stock status",
        "Add to Cart (auth-gated) → toast confirmation",
        "Heart icon → Wishlist toggle (instant, no reload)",
        "Craft, fabric, category all displayed",
    ]),
    ("🛒  Cart Side Drawer", [
        "Bag icon → side panel slides in from right",
        "Product image · name · qty controls · subtotal",
        "+ / − buttons sync quantity to backend instantly",
        "Live subtotal + Checkout button",
    ]),
    ("✅  Checkout & Orders", [
        "Delivery address form → POST /api/orders/",
        "Order + OrderItems created, cart auto-cleared",
        "Order Success page with order number",
        "Order history in My Account → Orders tab",
    ]),
]
for i, (title, buls) in enumerate(feats):
    col = i % 2; row = i // 2
    lx = 0.35 + col * 6.5; ty = 1.42 + row * 2.75
    rect(s, lx, ty, 6.2, 2.6, WHITE)
    rect(s, lx, ty, 6.2, 0.08, TEAL if row==0 else GOLD)
    txt(s, title, lx+0.18, ty+0.16, 5.8, 0.48, sz=15, bold=True, color=DARK)
    bullets(s, buls, lx+0.18, ty+0.7, 5.9, 1.75, sz=13)

# ═══════════════════════════════════════════════════════════════
# SLIDE 9 — WISHLIST & ACCOUNT
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Wishlist & My Account", "Full user account management")
footer(s, 9)

rect(s, 0.35, 1.42, 6.15, 5.62, WHITE)
rect(s, 0.35, 1.42, 0.14, 5.62, TEAL)
txt(s, "❤  Wishlist", 0.62, 1.5, 5.8, 0.5, sz=17, bold=True, color=TEAL, font=DISPLAY)
wl = [
    "Heart on every product card — click to save instantly",
    "POST /api/wishlist/  ·  DELETE /api/wishlist/<id>/",
    "My Account → Wishlist tab shows ProductCard grid",
    "Each card has image, price, badge, Add to Cart",
    "Requires login — toast shown to guest users",
]
bullets(s, wl, 0.55, 2.08, 5.75, 3.0, sz=14)

rect(s, 6.78, 1.42, 6.2, 5.62, WHITE)
rect(s, 6.78, 1.42, 0.14, 5.62, GOLD)
txt(s, "👤  My Account — 3 Tabs", 7.05, 1.5, 5.9, 0.5, sz=17, bold=True, color=DARK, font=DISPLAY)

tabs = [
    ("Profile",  TEAL, ["Name, email, phone, member since", "Fetch from /api/users/me/", "Logout clears JWT + redirects"]),
    ("Orders",   GOLD, ["Full order history from /api/orders/", "Order #, total, date, status badge", "Color: gold=pending · green=delivered"]),
    ("Wishlist", TEAL, ["ProductCard grid — same UI as Shop", "Interactive heart + Add to Cart", "Loaded from /api/wishlist/"]),
]
for i, (tab, col, buls) in enumerate(tabs):
    ty = 2.0 + i * 1.68
    rect(s, 7.05, ty, 5.75, 0.42, col)
    txt(s, tab, 7.15, ty+0.06, 5.55, 0.33, sz=14, bold=True, color=WHITE)
    for j, b in enumerate(buls):
        txt(s, f"▸  {b}", 7.05, ty+0.52+j*0.36, 5.8, 0.33, sz=12.5, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 10 — ADMIN DASHBOARD & ANALYTICS
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Admin Dashboard & Analytics", "Real-time backend data aggregation & export")
footer(s, 10)

features = [
    ("📊 Live Sales Analytics", TEAL, [
        "Total Revenue, Orders, and Average Order Value (AOV)",
        "Aggregated using Django ORM (Sum, Count) for performance",
        "React frontend visualizes 7-day revenue trend using Recharts",
    ]),
    ("🏆 Top Selling Products", GOLD, [
        "Dynamically ranked by quantity sold across all orders",
        "Provides immediate insight into Jetpur inventory demand",
        "Helps artisans know what to restock",
    ]),
    ("📥 Order CSV Export", TEAL, [
        "Backend generates a raw CSV file dynamically (/api/orders/export/)",
        "Admin can download offline copies of all orders",
        "Demonstrates non-JSON payload handling from Django API",
    ]),
    ("🔒 Role-Based Access", GOLD, [
        "Dashboard route strictly protected for users with is_staff=True",
        "Navbar link dynamically appears only when admin logs in",
        "Backend /api/analytics/ protected by IsAdminUser permission",
    ]),
]
for i, (title, color, buls) in enumerate(features):
    col = i % 2; row = i // 2
    lx = 0.35 + col * 6.5; ty = 1.42 + row * 2.72
    rect(s, lx, ty, 6.2, 2.58, WHITE)
    rect(s, lx, ty, 0.14, 2.58, color)
    txt(s, title, lx+0.28, ty+0.1, 5.8, 0.48, sz=15, bold=True, color=color, font=DISPLAY)
    bullets(s, buls, lx+0.28, ty+0.65, 5.8, 1.8, sz=13)


# ═══════════════════════════════════════════════════════════════
# SLIDE 11 — REST API
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "REST API Design", "Clean, versioned, authenticated endpoints")
footer(s, 10)

groups = [
    ("Products & Categories", GREEN, [
        ("GET",    "/api/products/",              "List products — filter / sort / search"),
        ("GET",    "/api/products/<slug>/",        "Product detail + images + variants"),
        ("GET",    "/api/categories/",             "All categories with product counts"),
    ]),
    ("Cart", TEAL, [
        ("GET",    "/api/cart/",                   "Current cart with items & total"),
        ("POST",   "/api/cart/add/",               "Add item {product, quantity}"),
        ("PATCH",  "/api/cart/item/<id>/",         "Update quantity"),
        ("DELETE", "/api/cart/item/<id>/delete/",  "Remove item"),
    ]),
    ("Orders & Wishlist", GOLD, [
        ("POST",   "/api/orders/",                 "Place order from cart"),
        ("GET",    "/api/orders/",                 "User order history"),
        ("GET",    "/api/wishlist/",               "Saved products"),
        ("POST",   "/api/wishlist/",               "Add to wishlist"),
        ("DELETE", "/api/wishlist/<id>/",          "Remove from wishlist"),
    ]),
    ("Auth", DARK, [
        ("POST",   "/api/auth/register/",          "Register new user"),
        ("POST",   "/api/auth/login/",             "Login → JWT access + refresh"),
        ("POST",   "/api/auth/refresh/",           "Refresh token"),
        ("GET",    "/api/users/me/",               "Logged-in profile"),
    ]),
]
meth_col = {"GET": GREEN, "POST": TEAL, "PATCH": RGBColor(0xE0,0xA6,0x14), "DELETE": RED}
for gi, (gname, color, eps) in enumerate(groups):
    col = gi % 2; row = gi // 2
    lx = 0.2 + col * 6.57; ty = 1.38 + row * 2.92
    h = len(eps)*0.52 + 0.52
    rect(s, lx, ty, 6.4, 0.48, color)
    txt(s, gname, lx+0.15, ty+0.07, 6.1, 0.36, sz=13, bold=True, color=WHITE)
    for ei, (method, path, desc) in enumerate(eps):
        ety = ty + 0.52 + ei*0.52
        rect(s, lx, ety, 6.4, 0.5, WHITE)
        mc = meth_col.get(method, DARK)
        rect(s, lx, ety, 0.72, 0.5, mc)
        txt(s, method, lx+0.02, ety+0.1, 0.68, 0.3,
            sz=9, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
        txt(s, path, lx+0.8, ety+0.04, 2.8, 0.22,
            sz=10, color=DARK, font=MONO, bold=True)
        txt(s, desc,  lx+0.8, ety+0.27, 5.5, 0.2,
            sz=9.5, color=GRAY, italic=True)

# ═══════════════════════════════════════════════════════════════
# SLIDE 11 — DATABASE DESIGN
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Database Design", "Django ORM models — 11 tables, clean relationships")
footer(s, 11)

rect(s, 0.2, 1.38, 12.93, 0.45, TEAL)
for label, lw, lx in [("Model",1.6,0.28),("Key Fields",7.2,1.95),("Relationship",3.6,9.15)]:
    txt(s, label, lx+0.08, 1.43, lw, 0.35, sz=13, bold=True, color=WHITE)

models = [
    ("Product",       "name, slug, price, final_price, discount_percent, craft, fabric, stock",  "FK → Category"),
    ("Category",      "name, slug, subcategory, image",                                           " — "),
    ("ProductImage",  "image, is_primary, order",                                                 "FK → Product"),
    ("ProductVariant","color, size, stock, sku",                                                  "FK → Product"),
    ("User",          "username, email, phone, is_wholesale, whatsapp_number",                    "AbstractUser"),
    ("Address",       "label, line1, city, state, pincode, is_default",                           "FK → User"),
    ("Cart",          "updated_at  ·  total (property)",                                          "OneToOne → User"),
    ("CartItem",      "quantity  ·  subtotal = price × qty (property)",                           "FK → Cart, Product"),
    ("Order",         "order_number, status, total, delivery_address, created_at",                "FK → User"),
    ("OrderItem",     "quantity, price_at_purchase",                                              "FK → Order, Product"),
    ("Wishlist",      "added_at",                                                                  "FK → User, Product"),
]
for i, (m, f, r) in enumerate(models):
    ty = 1.88 + i * 0.475
    bg = LTEAL if i % 2 == 0 else WHITE
    rect(s, 0.2, ty, 12.93, 0.46, bg)
    txt(s, m, 0.28, ty+0.08, 1.6, 0.34, sz=11.5, bold=True, color=TEAL, font=MONO)
    txt(s, f, 1.95, ty+0.08, 7.1, 0.34, sz=10, color=DARK)
    txt(s, r, 9.15, ty+0.08, 3.85, 0.34, sz=10, color=GRAY, italic=True)

# ═══════════════════════════════════════════════════════════════
# SLIDE 12 — SECURITY
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Security & Authentication", "JWT-based auth with data isolation")
footer(s, 12)

sec = [
    ("JWT Authentication", TEAL, [
        "SimpleJWT: access token (5 min) + refresh (7 days)",
        "Stored in localStorage via Zustand persist middleware",
        "All cart / orders / wishlist routes require Bearer token",
        "Silent refresh via POST /api/auth/refresh/",
    ]),
    ("Data Isolation", GOLD, [
        "All ORM queries filtered by request.user",
        "User A cannot access User B's cart or orders",
        "Wholesale pricing visible only to is_wholesale=True accounts",
        "Admin-only routes protected by IsAdminUser permission class",
    ]),
    ("CORS & Validation", TEAL, [
        "django-cors-headers restricts access to whitelisted origins",
        "Production: only https://aliksha.vercel.app can call API",
        "DRF serializers validate every API input before DB write",
        "Image uploads restricted by type + size (Pillow)",
    ]),
    ("Route Protection (Frontend)", GOLD, [
        "Cart, Checkout, Account pages redirect to /login if no token",
        "Wishlist heart shows toast 'Please login' for guest users",
        "Zustand isAuthenticated flag controls all protected UI",
        "Token expiry handled gracefully — user re-prompted to login",
    ]),
]
for i, (title, color, buls) in enumerate(sec):
    col = i % 2; row = i // 2
    lx = 0.35 + col * 6.5; ty = 1.42 + row * 2.72
    rect(s, lx, ty, 6.2, 2.58, WHITE)
    rect(s, lx, ty, 0.14, 2.58, color)
    txt(s, title, lx+0.28, ty+0.1, 5.8, 0.48, sz=15, bold=True, color=color, font=DISPLAY)
    bullets(s, buls, lx+0.28, ty+0.65, 5.8, 1.8, sz=13)

# ═══════════════════════════════════════════════════════════════
# SLIDE 13 — DEMO FLOW
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Live Demo Flow", "10-step walkthrough — under 3 minutes")
footer(s, 13)

demo = [
    ("01","Homepage",         "Hero · teal header · Shop Now CTA"),
    ("02","Product Catalogue","12+ products · craft tags · discount badges"),
    ("03","Filter & Search",  "Ajrakh filter + ₹500–₹5000 range → live results"),
    ("04","Product Detail",   "Gallery · description · Add to Cart"),
    ("05","Cart Drawer",      "Bag icon → side panel · qty controls · subtotal"),
    ("06","Wishlist",         "Heart icon → red · syncs to backend instantly"),
    ("07","Login / JWT",      "POST /auth/login → token issued → bag counter active"),
    ("08","Checkout",         "Address form → Order placed → Order Success page"),
    ("09","My Account",       "Profile · Orders · Wishlist tab (ProductCard grid)"),
    ("10","API Dashboard",    "http://127.0.0.1:8000/ → live stats + endpoints"),
]
for i, (num, title, desc) in enumerate(demo):
    col = i % 2; row = i // 2
    lx = 0.35 + col * 6.5; ty = 1.42 + row * 1.17
    rect(s, lx, ty, 6.2, 1.08, WHITE)
    rect(s, lx, ty, 0.6, 1.08, TEAL)
    txt(s, num, lx+0.06, ty+0.28, 0.52, 0.5, sz=15, bold=True,
        color=WHITE, align=PP_ALIGN.CENTER, font=DISPLAY)
    txt(s, title, lx+0.72, ty+0.07, 5.3, 0.42, sz=14, bold=True, color=DARK)
    txt(s, desc,  lx+0.72, ty+0.54, 5.3, 0.44, sz=11.5, color=TEAL, italic=True)

# ═══════════════════════════════════════════════════════════════
# SLIDE 14 — UNIQUE DIFFERENTIATORS
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "What Makes Aliksha Stand Out", "Not just a college project")
footer(s, 14)

unique = [
    (TEAL, "D2C for Jetpur Artisans",   "Zero commission. Artisan-owned. Built for Gujarat's fabric hub."),
    (GOLD, "Premium UI/UX",             "Sliding cart drawer, ProductCard wishlist grid, Playfair Display typography."),
    (TEAL, "Real Product Media",         "AI-generated photorealistic images: silk sarees, bandhani suits, batik fabric."),
    (GOLD, "Wholesale B2B Layer",        "Dedicated wholesale inquiry page. Pricing visible only to verified accounts."),
    (TEAL, "Craft-Type Discovery",       "Ajrakh · Bandhani · Batik · Embroidery · Zari filters — no other platform has this."),
    (GOLD, "Fully Deployable Today",     "Vercel + Render + PostgreSQL. One environment variable change from going live."),
]
for i, (color, title, desc) in enumerate(unique):
    col = i % 2; row = i // 2
    lx = 0.35 + col * 6.5; ty = 1.42 + row * 1.88
    rect(s, lx, ty, 6.2, 1.75, WHITE)
    rect(s, lx, ty, 6.2, 0.1, color)
    txt(s, title, lx+0.2, ty+0.18, 5.8, 0.48, sz=15, bold=True, color=TEAL, font=DISPLAY)
    txt(s, desc,  lx+0.2, ty+0.7,  5.8, 0.85, sz=13, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 15 — LIMITATIONS & FUTURE
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Limitations & Future Scope", "Honest about today, clear about tomorrow")
footer(s, 15)

rect(s, 0.35, 1.42, 5.9, 5.6, WHITE)
rect(s, 0.35, 1.42, 5.9, 0.52, RED)
txt(s, "Current Limitations", 0.55, 1.48, 5.6, 0.4, sz=15, bold=True, color=WHITE)
lims = [
    "Razorpay integrated but not fully wired to frontend checkout",
    "SQLite in development — PostgreSQL needed for production",
    "Product images stored locally — needs cloud storage (S3)",
    "No email notifications on order placed / shipped",
    "No real-time order tracking — status updated by admin manually",
    "Admin panel = Django built-in — no custom analytics dashboard",
    "No semantic / full-text product search",
    "No PWA / offline mode",
]
for j, item in enumerate(lims):
    ty = 2.05 + j*0.6
    rect(s, 0.5, ty+0.06, 0.3, 0.3, RED)
    txt(s, "✕", 0.5, ty+0.04, 0.3, 0.3, sz=12, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    txt(s, item, 0.9, ty+0.02, 5.2, 0.44, sz=12, color=DARK)

rect(s, 6.45, 1.42, 6.53, 5.6, WHITE)
rect(s, 6.45, 1.42, 6.53, 0.52, TEAL)
txt(s, "Phase 2 — Future Scope", 6.65, 1.48, 6.2, 0.4, sz=15, bold=True, color=WHITE)
future = [
    ("Razorpay Checkout",   "UPI · Card · Net Banking — full payment flow"),
    ("PostgreSQL + S3",     "Production DB + Cloudinary/S3 for images"),
    ("Custom Admin Panel",  "Sales analytics, inventory, order management"),
    ("Email Notifications", "SendGrid — order confirmation & shipping alerts"),
    ("Semantic Search",     "Embedding-based: 'red silk saree for wedding'"),
    ("WhatsApp Alerts",     "Twilio — order status and reminders"),
    ("Gujarati / Hindi UI", "Regional language support for broader reach"),
    ("PWA Mode",            "Offline-capable mobile app experience"),
]
for j, (title, desc) in enumerate(future):
    ty = 2.05 + j*0.6
    rect(s, 6.6, ty+0.06, 0.3, 0.3, TEAL)
    txt(s, "→", 6.6, ty+0.04, 0.3, 0.3, sz=12, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    txt(s, f"{title} — {desc}", 7.0, ty+0.02, 5.75, 0.44, sz=12, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 16 — RESULTS
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "Results & What Was Achieved", "Everything built and verified")
footer(s, 16)

achv_stats = [("8","Categories"),("12+","Products"),
              ("15+","API Endpoints"),("5","Django Apps"),
              ("100%","Mobile Responsive"),("₹0","Infra Cost")]
for i, (num, label) in enumerate(achv_stats):
    stat_box(s, num, label, 0.28 + i*2.14, 1.4)

checks = [
    "Full SPA — React + Vite + Tailwind CSS v4 themed to brand colors",
    "REST API — products, categories, cart, orders, wishlist, auth all working",
    "Sliding cart side-drawer with qty controls + live subtotal calculation",
    "Wishlist ProductCard grid in My Account tab — fully interactive",
    "JWT auth — register, login, refresh, route protection verified",
    "AI-generated product images — sarees, kurtis, batik, bandhani seeded",
    "seed_rich_data.py — 12 products across all 8 categories in one command",
    "API dashboard at / — live DB stats + full endpoint directory",
    "Wholesale inquiry page, About, Contact — all pages complete",
    "Responsive design — desktop, tablet, mobile verified",
]
rect(s, 0.35, 3.1, 12.63, 3.85, WHITE)
for i, item in enumerate(checks):
    col = i % 2; row = i // 2
    lx = 0.55 + col * 6.22; ty = 3.22 + row*0.68
    rect(s, lx, ty+0.08, 0.3, 0.3, TEAL)
    txt(s, "✓", lx+0.02, ty+0.06, 0.28, 0.3, sz=11, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    txt(s, item, lx+0.38, ty+0.05, 5.72, 0.44, sz=12, color=DARK)

# ═══════════════════════════════════════════════════════════════
# SLIDE 17 — REFERENCES
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, LTEAL)
header(s, "References & Inspiration", "Academic, Industry & Open-Source")
footer(s, 17)

refs_left = [
    ("Industry Inspiration", [
        "Suta.in — D2C handloom sarees, ₹200 Cr+ revenue",
        "Craftsvilla — First Indian ethnic e-commerce (acquired 2021)",
        "Jaypore — Premium Indian crafts (acquired by Aditya Birla Group)",
        "ONDC — Govt. of India open network for small artisan sellers",
    ]),
    ("Architecture References", [
        "Django REST Framework Official Docs — djangorestframework.org",
        "SimpleJWT — djangorestframework-simplejwt.readthedocs.io",
        "React Router v6 Docs — reactrouter.com",
        "Zustand State Management — github.com/pmndrs/zustand",
    ]),
]
refs_right = [
    ("UI / Design Inspiration", [
        "Misha Lakhani — mishalakhani.com (cart drawer UI pattern)",
        "Suta.in — typography and product card layout",
        "Google Fonts — Playfair Display · Cormorant Garamond · DM Sans",
        "Tailwind CSS v4 — utility-first CSS framework",
    ]),
    ("Academic / Conceptual", [
        "RESTful API Design Best Practices — Roy Fielding, 2000",
        "JWT Standard — RFC 7519 (JSON Web Token)",
        "12-Factor App Methodology — 12factor.net",
        "CORS Specification — W3C Fetch Standard",
    ]),
]
for col_i, refs in enumerate([refs_left, refs_right]):
    lx = 0.35 + col_i * 6.5
    for row_i, (title, items) in enumerate(refs):
        ty = 1.42 + row_i * 2.72
        rect(s, lx, ty, 6.2, 2.58, WHITE)
        rect(s, lx, ty, 6.2, 0.52, TEAL if row_i==0 else GOLD)
        txt(s, title, lx+0.18, ty+0.1, 5.8, 0.36, sz=14, bold=True, color=WHITE)
        bullets(s, items, lx+0.18, ty+0.62, 5.88, 1.82, sz=12.5)

# ═══════════════════════════════════════════════════════════════
# SLIDE 18 — CONCLUSION / THANK YOU
# ═══════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BL)
rect(s, 0, 0, 13.33, 7.5, TEAL)
rect(s, 0, 5.85, 13.33, 0.2, GOLD)

txt(s, "Conclusion", 0, 0.5, 13.33, 1.0,
    sz=46, bold=True, color=WHITE, align=PP_ALIGN.CENTER, font=DISPLAY)

rect(s, 1.5, 1.6, 10.33, 3.4, WHITE)
rect(s, 1.5, 1.6, 0.18, 3.4, GOLD)
txt(s,
    "Aliksha demonstrates that a production-quality, full-stack e-commerce platform can be "
    "built for a real Indian business niche — handcrafted ethnic wear — using entirely free, "
    "open-source tools.\n\n"
    "Every decision was made with a real user in mind: INR pricing, craft-type filters, "
    "a premium side-drawer cart, and a direct B2B wholesale channel for Jetpur artisans.\n\n"
    "The platform is fully functional and one deployment step away from going live. "
    "Phase 2 brings Razorpay, PostgreSQL, and email notifications.",
    1.8, 1.7, 9.85, 3.2, sz=14, color=DARK)

txt(s, "Thank You", 0, 5.15, 13.33, 0.88,
    sz=42, bold=True, color=GOLD, align=PP_ALIGN.CENTER, font=DISPLAY)
txt(s, "Department of Computer Science  ·  Gujarat University  ·  MCA Semester 4",
    0, 6.08, 13.33, 0.42, sz=13, color=WHITE, align=PP_ALIGN.CENTER)

# Save
out = r"c:/Users/HP/OneDrive/Desktop/e-comm_web_project/Aliksha_Presentation_Final.pptx"
prs.save(out)
print(f"Saved: {out}  |  Slides: {len(prs.slides)}")
