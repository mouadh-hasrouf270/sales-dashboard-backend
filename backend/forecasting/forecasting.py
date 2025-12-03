import pandas as pd
from statsmodels.tsa.arima.model import ARIMA
import pmdarima as pm
import numpy as np

def build_arima_forecast(forecast_steps=15):
    df = pd.read_csv(r"C:\Users\SURFACE\Desktop\dashboard\sample_101_sales.csv")
    df['Date'] = pd.to_datetime(df['Date'])
    df = df.sort_values('Date')
    series = df['Sales']

    train_size = int(len(series) * 0.8)
    train, test = series[:train_size], series[train_size:]


    model = ARIMA(train, order=(4,3,4))
    fitted = model.fit()

    forecast_result = fitted.get_forecast(steps=forecast_steps)
    forecast = forecast_result.predicted_mean
    conf_int = forecast_result.conf_int()

    mape = np.mean(np.abs((test[:forecast_steps] - forecast)/test[:forecast_steps])) * 100
    rmse = np.sqrt(np.mean((test[:forecast_steps] - forecast)**2))

    last_date = df['Date'].max()
    future_dates = pd.date_range(start=last_date + pd.Timedelta(days=1), periods=forecast_steps)

    result = {
        "forecast": [{"date": str(date.date()), "value": val} for date, val in zip(future_dates, forecast)],
        "lower_conf": [{"date": str(date.date()), "value": val} for date, val in zip(future_dates, conf_int.iloc[:,0])],
        "upper_conf": [{"date": str(date.date()), "value": val} for date, val in zip(future_dates, conf_int.iloc[:,1])],
        "MAPE": round(np.mean(np.abs((test[:forecast_steps] - forecast)/test[:forecast_steps]))*100, 2),
        "RMSE": round(np.sqrt(np.mean((test[:forecast_steps] - forecast)**2)), 2),
        "order": (4,3,4)
    }

    return result