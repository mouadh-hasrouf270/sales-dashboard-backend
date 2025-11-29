from django.contrib import admin
from .models import SalesData

class SalesDataAdmin(admin.ModelAdmin):
    list_display = ('product_name', 'quantity', 'price', 'date', 'uploaded_by', 'total')
    list_filter = ('date', 'uploaded_by')
    search_fields = ('product_name',)

admin.site.register(SalesData, SalesDataAdmin)