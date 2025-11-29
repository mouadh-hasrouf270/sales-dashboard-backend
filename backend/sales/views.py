from rest_framework import viewsets, permissions
from .models import SalesData
from .serializers import SalesDataSerializer

class SalesDataViewSet(viewsets.ModelViewSet):
    queryset = SalesData.objects.all().order_by('-date')
    serializer_class = SalesDataSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)