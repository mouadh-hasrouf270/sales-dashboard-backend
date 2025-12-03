from django.urls import path
from .views import forecast_api

urlpatterns = [
    path('api/forecast/', forecast_api, name='forecast-api'),
]