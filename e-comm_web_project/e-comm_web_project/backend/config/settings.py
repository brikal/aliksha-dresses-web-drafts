"""
Django settings for Aliksha Dresses & Kurtis e-commerce project.

ARCHITECTURE OVERVIEW (for college presentation):
- This is a Django REST Framework project that serves as the backend API
- The frontend (React) communicates with this API using HTTP requests
- JWT (JSON Web Tokens) is used for authentication
- The project follows a modular app structure: users, products, orders, etc.
"""

import os
from pathlib import Path
from datetime import timedelta

import environ
import dj_database_url

# ------------------------------------------------------------------
# BASE SETUP
# ------------------------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent.parent

# django-environ reads the .env file for secret/config values
env = environ.Env(DEBUG=(bool, False))
environ.Env.read_env(os.path.join(BASE_DIR, '.env'))

SECRET_KEY = env('SECRET_KEY')
DEBUG = env('DEBUG')
ALLOWED_HOSTS = env.list('ALLOWED_HOSTS', default=['localhost', '127.0.0.1'])

# ------------------------------------------------------------------
# INSTALLED APPS
# Explanation: Django uses a modular "app" architecture.
# Each app handles one domain (users, products, orders, etc.)
# Third-party apps extend Django's capabilities.
# ------------------------------------------------------------------
INSTALLED_APPS = [
    # Django built-in apps
    'django.contrib.admin',          # Admin panel
    'django.contrib.auth',           # Authentication system
    'django.contrib.contenttypes',   # Content type framework
    'django.contrib.sessions',       # Session management
    'django.contrib.messages',       # Messaging framework
    'django.contrib.staticfiles',    # Static file serving

    # Third-party apps
    'rest_framework',                # Django REST Framework — builds the API
    'corsheaders',                   # Cross-Origin Resource Sharing — lets React talk to Django
    'django_filters',                # Advanced filtering for API queries

    # Our custom apps (each is a self-contained module)
    'apps.users',                    # User registration, login, profiles, addresses
    'apps.products',                 # Product catalog, categories, images, variants
    'apps.orders',                   # Order management, order items
    'apps.cart',                     # Shopping cart
    'apps.payments',                 # Razorpay payment processing
    'apps.reviews',                  # Product reviews & ratings
    'apps.coupons',                  # Discount coupons
    'apps.wishlist',                 # User wishlists
    'apps.analytics',                # Admin analytics dashboard
    'apps.leads',                    # Contact inquiries and leads
]

# ------------------------------------------------------------------
# MIDDLEWARE
# Explanation: Middleware processes every HTTP request/response.
# They run in order — like a pipeline.
# ------------------------------------------------------------------
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',          # CORS must be first
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',     # Serves static files efficiently
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# ------------------------------------------------------------------
# DATABASE
# Explanation: We use SQLite for development (file-based, zero config).
# In production, we switch to PostgreSQL via DATABASE_URL env var.
# dj-database-url parses the URL into Django's database config format.
# ------------------------------------------------------------------
DATABASES = {
    'default': dj_database_url.parse(
        env('DATABASE_URL', default=f'sqlite:///{BASE_DIR / "db.sqlite3"}')
    )
}

# ------------------------------------------------------------------
# CUSTOM USER MODEL
# Explanation: We extend Django's built-in User with extra fields
# like phone number, wholesale status, etc.
# ------------------------------------------------------------------
AUTH_USER_MODEL = 'users.User'

# ------------------------------------------------------------------
# PASSWORD VALIDATION
# ------------------------------------------------------------------
AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# ------------------------------------------------------------------
# DJANGO REST FRAMEWORK
# Explanation: DRF is what turns Django into a REST API.
# - JWT authentication: stateless, token-based auth (no sessions needed)
# - IsAuthenticatedOrReadOnly: anyone can read, but writing needs login
# - Pagination: returns 20 items per page to avoid huge responses
# ------------------------------------------------------------------
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ),
    'DEFAULT_FILTER_BACKENDS': [
        'django_filters.rest_framework.DjangoFilterBackend',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
}

# ------------------------------------------------------------------
# JWT SETTINGS
# Explanation: Access tokens expire in 1 day, refresh tokens in 30 days.
# The client stores the access token and sends it with every request.
# When it expires, the refresh token is used to get a new access token.
# ------------------------------------------------------------------
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=30),
}

# ------------------------------------------------------------------
# CORS (Cross-Origin Resource Sharing)
# Explanation: The React frontend runs on localhost:5173,
# but the Django backend runs on localhost:8000.
# CORS headers allow the frontend to make requests to the backend.
# ------------------------------------------------------------------
CORS_ALLOWED_ORIGINS = env.list('FRONTEND_URL', default=['http://localhost:5173'])
CORS_ALLOW_CREDENTIALS = True

# ------------------------------------------------------------------
# INTERNATIONALIZATION
# ------------------------------------------------------------------
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'
USE_I18N = True
USE_TZ = True

# ------------------------------------------------------------------
# STATIC & MEDIA FILES
# Static = CSS, JS, images bundled with the app
# Media = user-uploaded files (product images, review photos)
# ------------------------------------------------------------------
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# ------------------------------------------------------------------
# DEFAULT PRIMARY KEY TYPE
# ------------------------------------------------------------------
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
