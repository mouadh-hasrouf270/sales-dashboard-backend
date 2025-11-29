from rest_framework import serializers
from .models import SalesData

class SalesDataSerializer(serializers.ModelSerializer):
    total = serializers.FloatField(read_only=True)

    class Meta:
        model = SalesData
        fields = ['id', 'product_name', 'quantity', 'price', 'date', 'total', 'uploaded_by']
        read_only_fields = ['uploaded_by']