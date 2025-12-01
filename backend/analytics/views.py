from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from sales.models import SalesData
from django.db.models import F, Sum, Count, FloatField, Q, ExpressionWrapper
from django.db.models.functions import TruncDate, Coalesce
from datetime import datetime

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def analytics_summary(request):
    valid_sales = SalesData.objects.exclude(
        Q(quantity__isnull=True) | Q(price__isnull=True)
    )

    # Filters
    date_param = request.query_params.get('date')
    product_param = request.query_params.get('product')

    if date_param:
        try:
            parsed_date = datetime.strptime(date_param, "%Y-%m-%d").date()
            valid_sales = valid_sales.filter(date=parsed_date)
        except ValueError:
            return Response(
                {"detail": "Invalid date format. Use YYYY-MM-DD."},
                status=400,
            )

    if product_param:
        valid_sales = valid_sales.filter(product_name=product_param)

    
    total_revenue = valid_sales.aggregate(
        total=Coalesce(Sum(ExpressionWrapper(
            F('quantity') * F('price'),
            output_field=FloatField()
        )), 0.0)
    )['total']

    
    total_orders = valid_sales.count()

    
    average_order_value = total_revenue / total_orders if total_orders > 0 else 0

    
    total_quantity = valid_sales.aggregate(
        total=Coalesce(Sum('quantity'), 0)
    )['total']

    
    top_products = list(
        valid_sales
        .values('product_name')
        .annotate(total_sold=Sum('quantity'))
        .order_by('-total_sold')[:5]
    )

    
    top_clients = list(
        valid_sales
        .values('uploaded_by__username')
        .annotate(
            orders_count=Count('id'),
            total_spent=Sum(ExpressionWrapper(
                F('quantity') * F('price'),
                output_field=FloatField()
            ))
        )
        .order_by('-total_spent')[:5]
    )

    sales_by_day_dict = {}
    for sale in valid_sales.values("date", "quantity", "price"):
        day = sale["date"]
        if not day:
            continue

        qty = sale["quantity"] or 0
        price = sale["price"] or 0.0

        total = float(qty) * float(price)
        sales_by_day_dict[day] = sales_by_day_dict.get(day, 0.0) + total

    sales_by_day = [
        {"day": day.isoformat(), "total_sales": total}
        for day, total in sorted(sales_by_day_dict.items(), key=lambda x: x[0])
    ]

    return Response({
        "total_revenue": float(total_revenue),
        "total_orders": total_orders,
        "average_order_value": float(average_order_value),
        "total_quantity": int(total_quantity) if total_quantity else 0,
        "top_products": top_products,
        "top_clients": top_clients,
        "sales_by_day": sales_by_day,
    })


@api_view(['GET'])
def products_list(request):
    products = SalesData.objects.values_list("product_name", flat=True).distinct()
    data = [{"product": p} for p in products]
    return Response(data)