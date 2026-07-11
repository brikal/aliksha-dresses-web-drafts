"""
Products App — Admin

Django Admin provides a web interface to manage database records.
Inline classes let you edit related models on the same page.
"""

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

    @admin.action(description='Mark selected products as active')
    def mark_active(self, request, queryset):
        queryset.update(is_active=True)

    @admin.action(description='Mark selected products as inactive')
    def mark_inactive(self, request, queryset):
        queryset.update(is_active=False)

    @admin.action(description='Mark selected products as featured')
    def mark_featured(self, request, queryset):
        queryset.update(is_featured=True)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'subcategory', 'is_active', 'order']
    list_editable = ['is_active', 'order']
    prepopulated_fields = {'slug': ('name',)}
