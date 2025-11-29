from rest_framework import routers
from .views import SalesDataViewSet
from django.urls import path, include

router = routers.DefaultRouter()
router.register(r'sales', SalesDataViewSet)

urlpatterns = [
    path('', include(router.urls)),
]