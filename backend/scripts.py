import os
import django
import random
from datetime import datetime
import pandas as pd


os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings") 
django.setup()


from sales.models import SalesData
from accounts.models import User

df = pd.read_csv(r"C:\Users\SURFACE\Desktop\dashboard\sample_101_sales.csv")
df.rename(columns=lambda x: x.strip(), inplace=True)  


products = ["Pizza", "Sushi", "Pasta", "Burger", "Salad"]


user = User.objects.get(username="moncef")  


for _, row in df.iterrows():
    SalesData.objects.create(
        uploaded_by=user,
        product_name=random.choice(products),
        quantity=random.randint(1,5),
        price=row['Sales'],       
        date=datetime.strptime(row['Date'], "%Y-%m-%d") 
    )

print("Data inserted successfully!")
