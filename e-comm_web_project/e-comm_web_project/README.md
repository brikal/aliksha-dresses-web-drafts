# ALIKSHA — E-Commerce Platform

> **Handcrafted Ethnic Wear** | Sarees & Dress Materials from Jetpur, Gujarat

A full-stack e-commerce platform built with **Django REST Framework** (backend) and **React + Vite + Tailwind CSS** (frontend).

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                    FRONTEND                      │
│        React + Vite + Tailwind CSS v4            │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│  │ Pages│ │Stores│ │Comps │ │  API │            │
│  └──────┘ └──────┘ └──────┘ └──┬───┘            │
│                                 │ Axios + JWT    │
└─────────────────────────────────┼────────────────┘
                                  │ HTTP (REST API)
┌─────────────────────────────────┼────────────────┐
│                    BACKEND      │                 │
│           Django REST Framework                   │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│  │Users │ │Prods │ │Orders│ │ Cart │            │
│  └──────┘ └──────┘ └──────┘ └──────┘            │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│  │Paymt │ │Review│ │Coupon│ │Wish  │            │
│  └──────┘ └──────┘ └──────┘ └──────┘            │
│                    │                              │
│              SQLite / PostgreSQL                  │
└─────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Backend (Django)

```bash
# Create virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate    # Mac/Linux

# Install dependencies
pip install -r backend/requirements.txt

# Run migrations & seed data
cd backend
python manage.py migrate
python seed_data.py

# Start server
python manage.py runserver     # → http://localhost:8000
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev                    # → http://localhost:5173
```

### Default Admin Credentials
- **Username:** admin
- **Password:** admin123
- **Admin Panel:** http://localhost:8000/admin/

---

## 📁 Project Structure

### Backend (Django REST Framework)
| App | Purpose |
|-----|---------|
| `users` | Custom user model, JWT auth, addresses |
| `products` | Product catalog, categories, images, variants |
| `orders` | Order lifecycle & management |
| `cart` | Shopping cart |
| `payments` | Razorpay integration |
| `reviews` | Product reviews with approval |
| `coupons` | Discount coupon system |
| `wishlist` | User wishlists |

### Frontend (React + Vite)
| Directory | Purpose |
|-----------|---------|
| `src/pages/` | Route-level page components |
| `src/components/` | Reusable UI components |
| `src/store/` | Zustand state management |
| `src/api/` | Axios API client |

---

## 🔑 Key Features

- ✅ JWT Authentication (login, register, profile)
- ✅ Product catalog with filtering (craft, price, category)
- ✅ Shopping cart with quantity management
- ✅ Coupon/discount system
- ✅ Razorpay payment integration
- ✅ WhatsApp order sharing
- ✅ Wishlist
- ✅ Product reviews with admin approval
- ✅ Wholesale buyer support
- ✅ Mobile-first responsive design
- ✅ Admin panel for stock/order management

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Teal | `#00B4C5` | CTAs, accents, links |
| Green Deep | `#1A7A6E` | Nav, headings |
| Gold | `#F5A623` | Badges, highlights |
| Navy | `#1B1F5E` | Body text |
| Off-White | `#FAF8F5` | Background |

**Fonts:** Playfair Display (headings) · DM Sans (body) · Cormorant Garamond (product names)

---

## 🛣️ API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register/` | No | Register |
| POST | `/api/auth/login/` | No | JWT login |
| GET/PUT | `/api/auth/profile/` | Yes | Profile |
| GET | `/api/products/` | No | Product list |
| GET | `/api/products/{slug}/` | No | Product detail |
| GET | `/api/products/featured/` | No | Featured |
| GET/POST | `/api/cart/` | Yes | Cart |
| POST | `/api/orders/` | Yes | Create order |
| POST | `/api/payments/create/` | Yes | Razorpay |
| POST | `/api/coupons/validate/` | Yes | Validate coupon |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Django 6, Django REST Framework |
| Auth | JWT (djangorestframework-simplejwt) |
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS v4 |
| State | Zustand |
| Animations | Framer Motion |
| Icons | Lucide React |
| Payments | Razorpay |

---

*Built for Aliksha Dresses & Kurtis | Jetpur, Gujarat | Scale-ready from Day 1*
