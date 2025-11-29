from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from sales.models import SalesData
from django.db.models import F,Sum, Avg,Count
from django.db.models.functions import TruncDate

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def analytics_summary(request):
    total_revenue = SalesData.objects.aggregate(
        total=Sum(F('quantity') * F('price'))
    )['total'] or 0

    total_orders = SalesData.objects.count()

    average_order_value = total_revenue / total_orders if total_orders > 0 else 0

    total_quantity = SalesData.objects.aggregate(
        total=Sum('quantity')
    )['total'] or 0

    top_products = (
        SalesData.objects
        .values('product_name')
        .annotate(total_sold=Sum('quantity'))
        .order_by('-total_sold')[:5]
    )
    top_clients = (
        SalesData.objects
        .values('uploaded_by__username')
        .annotate(
            orders_count=Count('id'),
            total_spent=Sum(F('quantity') * F('price'))
        )
        .order_by('-total_spent')[:5]
    )
    sales_by_day = (
        SalesData.objects
        .annotate(day=TruncDate('date'))
        .values('day')
        .annotate(total_sales=Sum(F('quantity') * F('price')))
        .order_by('day')
    )
    return Response({
        "total_revenue": total_revenue,
        "total_orders": total_orders,
        "average_order_value": average_order_value,
        "total_quantity": total_quantity,
        "top_products": list(top_products),
        "top_clients": list(top_clients),
        "sales_by_day": list(sales_by_day),
    })
