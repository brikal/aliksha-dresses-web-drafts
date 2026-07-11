"""
URL Configuration for Aliksha E-Commerce API.

HOW IT WORKS (for presentation):
- Each URL prefix maps to a Django "app" that handles that domain
- e.g., /api/products/ → products app handles listing, filtering, detail views
- /api/auth/ → users app handles login, registration, profile
- The admin panel is at /admin/ (Django's built-in administration interface)
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse
import django, sys, platform
from datetime import datetime


def api_root(request):
    # ── Pull live counts from the database ──
    from apps.products.models import Product, Category
    from apps.users.models import User
    from apps.orders.models import Order
    from apps.reviews.models import Review

    product_count = Product.objects.count()
    category_count = Category.objects.count()
    user_count = User.objects.count()
    order_count = Order.objects.count()
    review_count = Review.objects.count()

    server_time = datetime.now().strftime("%d %B %Y, %I:%M %p")
    py_version = f"{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}"
    dj_version = django.get_version()
    os_info = platform.system() + " " + platform.release()

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Aliksha &mdash; API Control Center</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*,*::before,*::after{{box-sizing:border-box;margin:0;padding:0}}
:root{{
  --bg:#0b0f1a;--surface:#121829;--surface-2:#1a2236;--surface-3:#232d44;
  --border:#2a3550;--text:#e2e8f0;--text-muted:#8896b3;
  --accent:#6366f1;--accent-glow:rgba(99,102,241,.35);
  --green:#22c55e;--green-bg:rgba(34,197,94,.12);
  --blue:#3b82f6;--blue-bg:rgba(59,130,246,.12);
  --purple:#a855f7;--purple-bg:rgba(168,85,247,.12);
  --amber:#f59e0b;--amber-bg:rgba(245,158,11,.12);
  --rose:#f43f5e;--rose-bg:rgba(244,63,94,.12);
  --cyan:#06b6d4;--cyan-bg:rgba(6,182,212,.12);
}}
body{{
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  background:var(--bg);color:var(--text);
  min-height:100vh;padding:0;
  background-image:
    radial-gradient(ellipse 80% 50% at 50% -20%,rgba(99,102,241,.15),transparent),
    radial-gradient(ellipse 60% 40% at 80% 100%,rgba(168,85,247,.08),transparent);
}}

/* ── Navbar ── */
.navbar{{
  position:sticky;top:0;z-index:100;
  background:rgba(11,15,26,.85);backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
  padding:0 32px;height:64px;
  display:flex;align-items:center;justify-content:space-between;
}}
.nav-brand{{display:flex;align-items:center;gap:12px;font-weight:700;font-size:1.15rem;letter-spacing:-.02em}}
.nav-brand .dot{{width:10px;height:10px;border-radius:50%;background:var(--green);box-shadow:0 0 8px var(--green);animation:pulse-dot 2s infinite}}
@keyframes pulse-dot{{0%,100%{{opacity:1}}50%{{opacity:.4}}}}
.nav-links{{display:flex;gap:8px}}
.nav-links a{{
  color:var(--text-muted);text-decoration:none;font-size:.875rem;font-weight:500;
  padding:8px 16px;border-radius:8px;transition:all .2s;
}}
.nav-links a:hover{{color:var(--text);background:var(--surface-2)}}
.nav-links a.primary{{background:var(--accent);color:#fff}}
.nav-links a.primary:hover{{background:#4f46e5}}

/* ── Layout ── */
.container{{max-width:1100px;margin:0 auto;padding:40px 24px 60px}}

/* ── Hero ── */
.hero{{text-align:center;padding:48px 0 56px}}
.hero-badge{{
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 16px;border-radius:999px;font-size:.8rem;font-weight:600;
  background:var(--green-bg);color:var(--green);border:1px solid rgba(34,197,94,.2);
  margin-bottom:24px;
}}
.hero h1{{font-size:2.8rem;font-weight:800;letter-spacing:-.04em;line-height:1.15;margin-bottom:16px}}
.hero h1 .gradient{{
  background:linear-gradient(135deg,var(--accent),var(--purple),var(--rose));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  background-clip:text;
}}
.hero p{{color:var(--text-muted);font-size:1.1rem;max-width:600px;margin:0 auto 32px;line-height:1.7}}
.hero-actions{{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}}
.btn{{
  display:inline-flex;align-items:center;gap:8px;padding:12px 24px;
  border-radius:10px;font-weight:600;font-size:.9rem;text-decoration:none;
  transition:all .25s;cursor:pointer;border:none;
}}
.btn-primary{{background:var(--accent);color:#fff;box-shadow:0 4px 20px var(--accent-glow)}}
.btn-primary:hover{{background:#4f46e5;transform:translateY(-2px);box-shadow:0 8px 30px var(--accent-glow)}}
.btn-outline{{background:transparent;color:var(--text);border:1px solid var(--border)}}
.btn-outline:hover{{background:var(--surface-2);border-color:var(--text-muted)}}

/* ── Stats ── */
.stats-grid{{
  display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-bottom:48px;
}}
@media(max-width:768px){{.stats-grid{{grid-template-columns:repeat(2,1fr)}}}}
.stat-card{{
  background:var(--surface);border:1px solid var(--border);border-radius:14px;
  padding:24px 20px;text-align:center;position:relative;overflow:hidden;
  transition:transform .25s,border-color .25s;
}}
.stat-card:hover{{transform:translateY(-4px);border-color:var(--accent)}}
.stat-card .icon{{
  width:44px;height:44px;border-radius:12px;margin:0 auto 14px;
  display:flex;align-items:center;justify-content:center;font-size:1.3rem;
}}
.stat-card .number{{font-size:2rem;font-weight:800;letter-spacing:-.03em;margin-bottom:4px}}
.stat-card .label{{color:var(--text-muted);font-size:.8rem;font-weight:500;text-transform:uppercase;letter-spacing:.06em}}

/* ── Section ── */
.section{{margin-bottom:48px}}
.section-header{{display:flex;align-items:center;gap:10px;margin-bottom:24px}}
.section-header h2{{font-size:1.35rem;font-weight:700;letter-spacing:-.02em}}
.section-header .line{{flex:1;height:1px;background:var(--border)}}

/* ── Endpoint Grid ── */
.endpoint-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px}}
.ep-card{{
  background:var(--surface);border:1px solid var(--border);border-radius:14px;
  padding:20px;display:flex;align-items:flex-start;gap:16px;
  transition:all .25s;cursor:pointer;text-decoration:none;color:inherit;
}}
.ep-card:hover{{background:var(--surface-2);border-color:var(--accent);transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.2)}}
.ep-icon{{
  width:44px;height:44px;border-radius:12px;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;font-size:1.2rem;
}}
.ep-card h3{{font-size:.95rem;font-weight:600;margin-bottom:4px}}
.ep-card .ep-path{{
  font-family:'SF Mono',ui-monospace,monospace;font-size:.78rem;
  color:var(--accent);margin-bottom:6px;
}}
.ep-card .ep-desc{{font-size:.82rem;color:var(--text-muted);line-height:1.5}}
.ep-card .methods{{display:flex;gap:5px;margin-top:8px}}
.ep-card .methods span{{
  font-size:.65rem;font-weight:700;padding:3px 7px;border-radius:4px;
  text-transform:uppercase;letter-spacing:.04em;
}}
.m-get{{background:var(--green-bg);color:var(--green)}}
.m-post{{background:var(--blue-bg);color:var(--blue)}}
.m-put{{background:var(--amber-bg);color:var(--amber)}}
.m-del{{background:var(--rose-bg);color:var(--rose)}}

/* ── Architecture ── */
.arch-flow{{
  display:flex;align-items:center;justify-content:center;gap:0;
  padding:32px 16px;flex-wrap:wrap;
}}
.arch-node{{
  background:var(--surface);border:1px solid var(--border);border-radius:14px;
  padding:20px 24px;text-align:center;min-width:140px;
  transition:all .3s;
}}
.arch-node:hover{{border-color:var(--accent);transform:scale(1.04)}}
.arch-node .a-icon{{font-size:1.8rem;margin-bottom:8px}}
.arch-node .a-title{{font-weight:700;font-size:.9rem;margin-bottom:2px}}
.arch-node .a-sub{{font-size:.75rem;color:var(--text-muted)}}
.arch-arrow{{
  color:var(--accent);font-size:1.3rem;padding:0 8px;
  animation:arrow-pulse 1.5s ease-in-out infinite;
}}
@keyframes arrow-pulse{{0%,100%{{opacity:.4}}50%{{opacity:1}}}}

/* ── Tech Stack ── */
.tech-grid{{display:flex;flex-wrap:wrap;gap:10px}}
.tech-tag{{
  display:inline-flex;align-items:center;gap:8px;
  background:var(--surface);border:1px solid var(--border);border-radius:10px;
  padding:10px 16px;font-size:.82rem;font-weight:500;
  transition:all .2s;
}}
.tech-tag:hover{{border-color:var(--accent);background:var(--surface-2)}}
.tech-tag .t-dot{{width:8px;height:8px;border-radius:50%}}

/* ── Server Info ── */
.server-info{{
  background:var(--surface);border:1px solid var(--border);border-radius:14px;
  padding:24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;
}}
.info-item .info-label{{font-size:.75rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}}
.info-item .info-value{{font-size:.9rem;font-weight:600}}

/* ── Footer ── */
.footer{{
  text-align:center;padding:32px 0 0;margin-top:16px;
  border-top:1px solid var(--border);color:var(--text-muted);font-size:.82rem;
}}

/* ── Animations ── */
@keyframes fade-up{{from{{opacity:0;transform:translateY(20px)}}to{{opacity:1;transform:translateY(0)}}}}
.fade-up{{animation:fade-up .6s ease-out both}}
.delay-1{{animation-delay:.1s}}.delay-2{{animation-delay:.2s}}.delay-3{{animation-delay:.3s}}
.delay-4{{animation-delay:.4s}}.delay-5{{animation-delay:.5s}}

/* ── Counter Animation ── */
@keyframes count-up{{from{{opacity:0;transform:scale(.5)}}to{{opacity:1;transform:scale(1)}}}}
.count-anim{{animation:count-up .5s ease-out both}}
</style>
</head>
<body>

<!-- Navbar -->
<nav class="navbar">
  <div class="nav-brand">
    <span class="dot"></span> Aliksha API
  </div>
  <div class="nav-links">
    <a href="/api/products/">Products</a>
    <a href="/api/orders/">Orders</a>
    <a href="/api/auth/">Auth</a>
    <a href="/admin/" class="primary">Admin Panel</a>
  </div>
</nav>

<div class="container">

  <!-- Hero -->
  <section class="hero fade-up">
    <div class="hero-badge">
      <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8"/></svg>
      All systems operational
    </div>
    <h1>Aliksha <span class="gradient">E-Commerce</span><br>API Control Center</h1>
    <p>Full-stack backend powering the Aliksha Dresses &amp; Kurtis platform. Built with Django REST Framework, JWT authentication, and modular app architecture.</p>
    <div class="hero-actions">
      <a href="/admin/" class="btn btn-primary">
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
        Open Admin Dashboard
      </a>
      <a href="/api/products/" class="btn btn-outline">Browse Products API &rarr;</a>
    </div>
  </section>

  <!-- Live Stats -->
  <section class="section fade-up delay-1">
    <div class="section-header">
      <h2>&#128202; Live Database Stats</h2>
      <div class="line"></div>
    </div>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="icon" style="background:var(--blue-bg)">&#128722;</div>
        <div class="number count-anim" style="color:var(--blue)">{product_count}</div>
        <div class="label">Products</div>
      </div>
      <div class="stat-card">
        <div class="icon" style="background:var(--purple-bg)">&#128193;</div>
        <div class="number count-anim" style="color:var(--purple)">{category_count}</div>
        <div class="label">Categories</div>
      </div>
      <div class="stat-card">
        <div class="icon" style="background:var(--green-bg)">&#128100;</div>
        <div class="number count-anim" style="color:var(--green)">{user_count}</div>
        <div class="label">Users</div>
      </div>
      <div class="stat-card">
        <div class="icon" style="background:var(--amber-bg)">&#128230;</div>
        <div class="number count-anim" style="color:var(--amber)">{order_count}</div>
        <div class="label">Orders</div>
      </div>
      <div class="stat-card">
        <div class="icon" style="background:var(--rose-bg)">&#11088;</div>
        <div class="number count-anim" style="color:var(--rose)">{review_count}</div>
        <div class="label">Reviews</div>
      </div>
    </div>
  </section>

  <!-- Architecture Flow -->
  <section class="section fade-up delay-2">
    <div class="section-header">
      <h2>&#127959; System Architecture</h2>
      <div class="line"></div>
    </div>
    <div class="arch-flow">
      <div class="arch-node">
        <div class="a-icon">&#127760;</div>
        <div class="a-title">React Frontend</div>
        <div class="a-sub">localhost:5173</div>
      </div>
      <div class="arch-arrow">&#10230;</div>
      <div class="arch-node">
        <div class="a-icon">&#128272;</div>
        <div class="a-title">JWT Auth</div>
        <div class="a-sub">Token-based</div>
      </div>
      <div class="arch-arrow">&#10230;</div>
      <div class="arch-node" style="border-color:var(--accent)">
        <div class="a-icon">&#9889;</div>
        <div class="a-title">Django REST API</div>
        <div class="a-sub">localhost:8000</div>
      </div>
      <div class="arch-arrow">&#10230;</div>
      <div class="arch-node">
        <div class="a-icon">&#128451;</div>
        <div class="a-title">SQLite / PostgreSQL</div>
        <div class="a-sub">Database</div>
      </div>
      <div class="arch-arrow">&#10230;</div>
      <div class="arch-node">
        <div class="a-icon">&#128179;</div>
        <div class="a-title">Razorpay</div>
        <div class="a-sub">Payments</div>
      </div>
    </div>
  </section>

  <!-- API Modules -->
  <section class="section fade-up delay-3">
    <div class="section-header">
      <h2>&#128268; API Modules</h2>
      <div class="line"></div>
    </div>
    <div class="endpoint-grid">
      <a href="/api/products/" class="ep-card">
        <div class="ep-icon" style="background:var(--blue-bg)">&#128090;</div>
        <div>
          <h3>Products &amp; Catalog</h3>
          <div class="ep-path">/api/products/</div>
          <div class="ep-desc">Full catalog with categories, variants, images, filtering, and search.</div>
          <div class="methods"><span class="m-get">GET</span><span class="m-post">POST</span><span class="m-put">PUT</span><span class="m-del">DEL</span></div>
        </div>
      </a>
      <a href="/api/auth/" class="ep-card">
        <div class="ep-icon" style="background:var(--green-bg)">&#128274;</div>
        <div>
          <h3>Authentication</h3>
          <div class="ep-path">/api/auth/</div>
          <div class="ep-desc">JWT login, registration, profiles, and token refresh.</div>
          <div class="methods"><span class="m-post">POST</span><span class="m-get">GET</span><span class="m-put">PUT</span></div>
        </div>
      </a>
      <a href="/api/cart/" class="ep-card">
        <div class="ep-icon" style="background:var(--amber-bg)">&#128722;</div>
        <div>
          <h3>Shopping Cart</h3>
          <div class="ep-path">/api/cart/</div>
          <div class="ep-desc">Add, update, remove items. Auto-calculates totals and discounts.</div>
          <div class="methods"><span class="m-get">GET</span><span class="m-post">POST</span><span class="m-put">PUT</span><span class="m-del">DEL</span></div>
        </div>
      </a>
      <a href="/api/orders/" class="ep-card">
        <div class="ep-icon" style="background:var(--purple-bg)">&#128230;</div>
        <div>
          <h3>Order Management</h3>
          <div class="ep-path">/api/orders/</div>
          <div class="ep-desc">Order placement, status tracking, and full lifecycle management.</div>
          <div class="methods"><span class="m-get">GET</span><span class="m-post">POST</span><span class="m-put">PUT</span></div>
        </div>
      </a>
      <a href="/api/payments/" class="ep-card">
        <div class="ep-icon" style="background:var(--rose-bg)">&#128179;</div>
        <div>
          <h3>Payment Gateway</h3>
          <div class="ep-path">/api/payments/</div>
          <div class="ep-desc">Razorpay integration with webhook verification and receipts.</div>
          <div class="methods"><span class="m-post">POST</span></div>
        </div>
      </a>
      <a href="/api/reviews/" class="ep-card">
        <div class="ep-icon" style="background:var(--cyan-bg)">&#11088;</div>
        <div>
          <h3>Reviews &amp; Ratings</h3>
          <div class="ep-path">/api/reviews/</div>
          <div class="ep-desc">Product reviews with star ratings and aggregated scores.</div>
          <div class="methods"><span class="m-get">GET</span><span class="m-post">POST</span><span class="m-del">DEL</span></div>
        </div>
      </a>
      <a href="/api/coupons/" class="ep-card">
        <div class="ep-icon" style="background:var(--amber-bg)">&#127915;</div>
        <div>
          <h3>Discount Coupons</h3>
          <div class="ep-path">/api/coupons/</div>
          <div class="ep-desc">Apply and validate coupon codes with usage limits.</div>
          <div class="methods"><span class="m-post">POST</span><span class="m-get">GET</span></div>
        </div>
      </a>
      <a href="/api/wishlist/" class="ep-card">
        <div class="ep-icon" style="background:var(--rose-bg)">&#10084;&#65039;</div>
        <div>
          <h3>Wishlist</h3>
          <div class="ep-path">/api/wishlist/</div>
          <div class="ep-desc">Save and manage favorite products for later purchase.</div>
          <div class="methods"><span class="m-get">GET</span><span class="m-post">POST</span><span class="m-del">DEL</span></div>
        </div>
      </a>
    </div>
  </section>

  <!-- Tech Stack -->
  <section class="section fade-up delay-4">
    <div class="section-header">
      <h2>&#128736; Technology Stack</h2>
      <div class="line"></div>
    </div>
    <div class="tech-grid">
      <div class="tech-tag"><span class="t-dot" style="background:#092e20"></span>Django {dj_version}</div>
      <div class="tech-tag"><span class="t-dot" style="background:#a12a2b"></span>Django REST Framework</div>
      <div class="tech-tag"><span class="t-dot" style="background:#3776ab"></span>Python {py_version}</div>
      <div class="tech-tag"><span class="t-dot" style="background:#f0db4f"></span>JWT Authentication</div>
      <div class="tech-tag"><span class="t-dot" style="background:#61dafb"></span>React (Frontend)</div>
      <div class="tech-tag"><span class="t-dot" style="background:#003b57"></span>SQLite / PostgreSQL</div>
      <div class="tech-tag"><span class="t-dot" style="background:#2684ff"></span>Razorpay Payments</div>
      <div class="tech-tag"><span class="t-dot" style="background:#e535ab"></span>CORS Headers</div>
      <div class="tech-tag"><span class="t-dot" style="background:#fff"></span>WhiteNoise Static</div>
      <div class="tech-tag"><span class="t-dot" style="background:#ff6f61"></span>Pillow (Images)</div>
    </div>
  </section>

  <!-- Server Info -->
  <section class="section fade-up delay-5">
    <div class="section-header">
      <h2>&#128421; Server Information</h2>
      <div class="line"></div>
    </div>
    <div class="server-info">
      <div class="info-item">
        <div class="info-label">Status</div>
        <div class="info-value" style="color:var(--green)">&#9679; Running</div>
      </div>
      <div class="info-item">
        <div class="info-label">Server Time</div>
        <div class="info-value">{server_time}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Python</div>
        <div class="info-value">{py_version}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Django</div>
        <div class="info-value">{dj_version}</div>
      </div>
      <div class="info-item">
        <div class="info-label">OS</div>
        <div class="info-value">{os_info}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Debug Mode</div>
        <div class="info-value" style="color:var(--amber)">Enabled</div>
      </div>
    </div>
  </section>

  <footer class="footer">
    Built with &#128156; using Django REST Framework &bull; Aliksha Dresses &amp; Kurtis &bull; MCA Project 2026
  </footer>

</div>

<script>
// Animated counters
document.querySelectorAll('.stat-card .number').forEach(el => {{
  const target = parseInt(el.textContent);
  if (isNaN(target) || target === 0) return;
  let current = 0;
  const step = Math.max(1, Math.floor(target / 40));
  const interval = setInterval(() => {{
    current += step;
    if (current >= target) {{ current = target; clearInterval(interval); }}
    el.textContent = current;
  }}, 30);
}});

// Fade-in on scroll
const observer = new IntersectionObserver(entries => {{
  entries.forEach(e => {{ if(e.isIntersecting) e.target.classList.add('fade-up'); }});
}}, {{ threshold: 0.1 }});
document.querySelectorAll('.section').forEach(s => observer.observe(s));
</script>
</body>
</html>"""
    return HttpResponse(html)

urlpatterns = [

    path('', api_root, name='api_root'),
    # Django Admin — built-in admin panel for managing data
    path('admin/', admin.site.urls),

    # API endpoints — each app has its own urls.py
    path('api/auth/',     include('apps.users.urls')),
    path('api/products/', include('apps.products.urls')),
    path('api/cart/',     include('apps.cart.urls')),
    path('api/orders/',   include('apps.orders.urls')),
    path('api/payments/', include('apps.payments.urls')),
    path('api/reviews/',  include('apps.reviews.urls')),
    path('api/coupons/',  include('apps.coupons.urls')),
    path('api/wishlist/', include('apps.wishlist.urls')),
    path('api/analytics/',include('apps.analytics.urls')),
    path('api/leads/',    include('apps.leads.urls')),
]

# Serve media files during development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
