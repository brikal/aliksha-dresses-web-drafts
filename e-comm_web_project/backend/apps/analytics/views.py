"""
Analytics Views — Admin Dashboard Data
Provides comprehensive aggregation of sales, orders, and products for the admin panel.
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from django.db.models import Sum, Count, F
from django.db.models.functions import TruncDate
from django.utils import timezone
from datetime import timedelta

from apps.orders.models import Order, OrderItem
from apps.products.models import Product
from apps.users.models import User

class AnalyticsDashboardView(APIView):
    """
    GET /api/analytics/dashboard/
    Requires Admin privileges (is_staff).
    """
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        now = timezone.now()
        thirty_days_ago = now - timedelta(days=30)
        seven_days_ago = now - timedelta(days=7)

        # 1. High-Level Stats
        total_revenue = Order.objects.aggregate(total=Sum('total'))['total'] or 0
        total_orders = Order.objects.count()
        total_customers = User.objects.filter(is_staff=False).count()
        aov = round(total_revenue / total_orders, 2) if total_orders > 0 else 0

        # 2. Orders by Status
        status_breakdown = Order.objects.values('status').annotate(count=Count('id')).order_by('-count')

        # 3. Top 5 Best-Selling Products (by quantity)
        top_products = OrderItem.objects.values(
            'product_name'
        ).annotate(
            total_sold=Sum('quantity'),
            revenue=Sum(F('quantity') * F('price'))
        ).order_by('-total_sold')[:5]

        # 4. Sales Trend (Last 7 Days)
        sales_trend = Order.objects.filter(
            created_at__gte=seven_days_ago
        ).annotate(
            date=TruncDate('created_at')
        ).values('date').annotate(
            daily_revenue=Sum('total'),
            orders=Count('id')
        ).order_by('date')

        # Format trend data for charting
        trend_data = []
        for i in range(7, -1, -1):
            d = (now - timedelta(days=i)).date()
            # Find in query results
            day_data = next((item for item in sales_trend if item['date'] == d), None)
            trend_data.append({
                'date': d.strftime('%Y-%m-%d'),
                'revenue': day_data['daily_revenue'] if day_data else 0,
                'orders': day_data['orders'] if day_data else 0
            })

        # 5. Recent Orders snippet (expanded for Orders Tab)
        recent_orders = Order.objects.select_related('user').order_by('-created_at')[:50]
        recent_orders_data = [
            {
                'order_number': o.order_number,
                'customer': o.user.get_full_name() or o.user.username,
                'total': o.total,
                'status': o.status,
                'date': o.created_at.strftime('%Y-%m-%d %H:%M')
            }
            for o in recent_orders
        ]

        # 6. Low stock alerts (<= 5 items)
        low_stock_products = Product.objects.filter(stock__lte=5).values('name', 'stock').order_by('stock')

        return Response({
            'overview': {
                'total_revenue': total_revenue,
                'total_orders': total_orders,
                'total_customers': total_customers,
                'average_order_value': aov,
            },
            'status_breakdown': status_breakdown,
            'top_products': list(top_products),
            'sales_trend': trend_data,
            'recent_orders': recent_orders_data,
            'low_stock_alerts': list(low_stock_products)
        })


class AdminInventoryUpdateView(APIView):
    """
    PATCH /api/analytics/products/<id>/
    Allows admin to quick-edit stock, discount, and visibility.
    """
    permission_classes = [permissions.IsAdminUser]

    def patch(self, request, product_id):
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, status=404)

        data = request.data
        if 'stock' in data:
            product.stock = max(0, int(data['stock']))
        if 'discount_percent' in data:
            product.discount_percent = max(0, min(100, int(data['discount_percent'])))
        if 'is_active' in data:
            # Convert JSON bool or string 'true'/'false' to bool
            is_active = data['is_active']
            if isinstance(is_active, str):
                is_active = is_active.lower() == 'true'
            product.is_active = is_active

        product.save()
        
        return Response({
            'success': True,
            'product': {
                'id': product.id,
                'stock': product.stock,
                'discount_percent': product.discount_percent,
                'is_active': product.is_active,
                'final_price': product.final_price
            }
        })


class AdminRestockRequestView(APIView):
    """
    POST /api/analytics/products/<id>/restock/
    Simulates sending an automated restock request to artisans.
    """
    permission_classes = [permissions.IsAdminUser]

    def post(self, request, product_id):
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({'error': 'Product not found'}, status=404)

        # AUTOMATION: Simulated WhatsApp Dispatch
        artisan_number = "+91 93757 11330" 
        print("--------------------------------------------------")
        print(f"AUTOMATED DISPATCH TRIGGERED: Restock Request")
        print(f">> WA MESSAGE SENT to {artisan_number}:")
        print(f"   'Hello! We need a restock for product: {product.name} (ID: {product.id}). Current stock is {product.stock}. Please let us know the lead time.'")
        print("--------------------------------------------------")

        return Response({
            'success': True,
            'message': 'Restock request dispatched to artisans.'
        })
