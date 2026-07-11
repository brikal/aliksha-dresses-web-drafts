# Aliksha E-Commerce Project - AI Coding Agent Instructions

## Project Overview
**Aliksha** is a Django-based e-commerce platform specializing in traditional Indian textiles (sarees, dresses). It's a multi-app architecture with session-based cart management and a simple order system.

### Core Architecture
- **Framework**: Django 6.0 with SQLite database
- **Four main apps**: `core` (pages/search), `products` (catalog), `cart` (session-based), `orders` (checkout)
- **Cart Storage**: Django sessions (`request.session['cart']`) as dictionary: `{product_id_str: quantity}`
- **No User Authentication**: Public shop with order capture (name, phone, address)

## Critical Data Flow Patterns

### Shopping Cart Lifecycle
1. **Add to Cart**: Session dict updated, product_id converted to string, quantity incremented if exists
2. **View Cart**: Session dict queried, products fetched via `get_object_or_404()`, subtotals calculated in view
3. **Checkout**: Cart items converted to `OrderItem` entries, session cleared after order creation
4. **Key Pattern**: Product IDs stored as strings in session; always convert when accessing DB

### Order Processing Pattern
```python
# Checkout flow: POST form → create Order → bulk-create OrderItems → clear session → render success
# OrderItem ties product snapshot (quantity + price at purchase time) to Order
# Related name 'items': Order.items.all() retrieves all OrderItems for an order
```

## File Organization & Templates

### App Directory Structure
- **core/**: Homepage, about, contact, collections page, search API (JSON)
- **products/**: Single product detail view, Product model (name, price, description, image, created_at)
- **cart/**: Session-based cart operations (add, view, remove)
- **orders/**: Order & OrderItem models, checkout form processing
- **core/templates/**: All 9 HTML templates (base.html extended)

### Template Key Points
- **base.html** (255 lines): Master template with navbar, search bar, cart icon
- **Search JS integration**: `#searchInput` triggers AJAX calls to `/search/` endpoint returning JSON
- **Form handling**: Checkout form POSTs name, phone, address; contact page checks `request.method == "POST"`

## Common Development Patterns

### View Conventions
- Import products app models explicitly: `from products.models import Product # type: ignore`
- Use `get_object_or_404()` for single product fetches (returns 404 if missing)
- Pass context dicts to templates with snake_case keys
- For list views, fetch full queryset (no pagination implemented yet)

### Model Relationships
- **Order → OrderItem** (ForeignKey, cascading delete)
- **OrderItem → Product** (ForeignKey, cascading delete)
- **No Category model**: Categories hardcoded in `category_view()` with mock data generation
- **Product image field**: Uses `upload_to='products/'`, stored in `media/products/`

### Session-Based Cart Pattern
```python
# Always work with string IDs in session for JSON serialization
cart = request.session.get('cart', {})  # Default empty dict
product_id = str(product_id)  # Convert to string
request.session['cart'] = cart  # Mark session as modified
```

## Key Integration Points

### Search API (`/search/`)
- GET parameter: `q` (query string)
- Returns JSON array of products matching name OR description (case-insensitive)
- Limit: 10 results, minimum query length: 2 characters
- Response: `[{id, name, price (stringified), image}]`

### URL Routing
- Product detail: `/product/<int:id>/` → `product_detail(request, id)`
- Category browsing: `/category/<str:category_slug>/` → mock data (not DB-backed)
- Add to cart: `/add-to-cart/<int:product_id>/` → redirects to `/cart/`
- Remove from cart: `/remove-from-cart/<int:product_id>/` → redirects to `/cart/`

## Development & Testing Workflow

### Django Commands
```bash
python manage.py makemigrations  # Create migration files (app_name/migrations/)
python manage.py migrate         # Apply migrations to db.sqlite3
python manage.py createsuperuser # Create admin panel user
python manage.py runserver       # Start dev server (default: http://127.0.0.1:8000/)
```

### Admin Panel
# Aliksha — AI Coding Agent Quick Instructions

Purpose: provide the minimal, project-specific knowledge an AI agent needs to be productive editing this Django app.

- Architecture: Django 6 app with four main apps: `core`, `products`, `cart`, `orders`.
- DB: SQLite (`db.sqlite3`) used for products and orders; static files under `static/`, uploaded images under `media/products/`.

- Key patterns:
	- Session cart: `request.session['cart']` stores `{"<product_id>": quantity}` where keys are strings. Always cast ids: `product_id = int(k)` when querying DB.
	- Checkout: POST form → create `Order` → create `OrderItem` records (snapshot price/quantity) → clear `request.session['cart']`.
	- No auth: Orders save buyer info (name, phone, address) instead of a User FK.

- Important endpoints / files to reference:
	- Product detail: [products/views.py](products/views.py) → `/product/<int:id>/` handled by `product_detail`.
	- Cart ops: [cart/views.py](cart/views.py) includes add/view/remove handlers and session logic.
	- Checkout & orders: [orders/views.py](orders/views.py) and [orders/models.py](orders/models.py).
	- Search API: [core/views.py](core/views.py) exposes `/search/` (query param `q`, returns JSON, limited results).
	- Templates: see `core/templates/` (base.html, product_detail.html, cart.html, checkout.html).

- Conventions you must follow when editing:
	- Use `get_object_or_404()` for single-product fetches (pattern used across views).
	- Import model modules explicitly: `from products.models import Product  # type: ignore` (present in codebase).
	- Respect session key stringification: always convert between `str` (session) and `int` (DB).

- Dev tasks & commands (typical workflow):
	- Migrations: `python manage.py makemigrations` then `python manage.py migrate`.
	- Run server: `python manage.py runserver` (DEBUG mode serves `/media/` URLs).
	- Admin: `/admin/` registers `Product`, `Order`, `OrderItem` (see `products/admin.py`, `orders/admin.py`).

- Known limitations to keep in mind:
	- Categories are not DB-backed: `category_view()` generates mock data (edit with caution).
	- No pagination in list views — large querysets are returned whole.
	- Contact form does not send email; POST toggles a success flag in the template.

Example session-cart snippet (follow this pattern):
```python
cart = request.session.get('cart', {})
pid = str(product.id)
cart[pid] = cart.get(pid, 0) + 1
request.session['cart'] = cart
```

If you modify checkout or cart code, run the app locally and test in a fresh browser session (incognito) to confirm session behavior and `media/` URLs.

File to update if you change models/migrations: `db.sqlite3` will be migrated by `manage.py migrate` — keep migrations under each app's `migrations/`.

Last updated: 2026-01-27
