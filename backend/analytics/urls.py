from django.urls import path
from .views import analytics_summary , products_list
urlpatterns = [
    path('summary/', analytics_summary),
    path('products/', products_list),
]