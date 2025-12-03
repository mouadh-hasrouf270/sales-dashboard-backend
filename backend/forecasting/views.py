from rest_framework.decorators import api_view
from rest_framework.response import Response
from .forecasting import build_arima_forecast

@api_view(['GET'])
def forecast_api(request):
    result = build_arima_forecast(forecast_steps=15)
    return Response(result)