from django.db import models
from accounts.models import User

class SalesData(models.Model):
    uploaded_by = models.ForeignKey(User, on_delete=models.CASCADE)
    product_name = models.CharField(max_length=255)
    quantity = models.IntegerField()
    price = models.FloatField()
    date = models.DateField()

    def total(self):
        return self.quantity * self.price

    def __str__(self):
        return f"{self.product_name} - {self.date} - {self.total()}"