import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
} from "recharts";
import API from "../api/api";

function ForecastChart({
  title = "Forecast Results",
  xKey = "date",
  lineKey = "forecast",
  actualKey = "actual",
  forecastColor = "#1976d2",
  actualColor = "#ef5350",
  lowerColor = "#90caf9",
  upperColor = "#90caf9",
  height = 350,
  fullWidth = false,
  valueFormatter,
}) {
  const [data, setData] = useState([]);
  const [mape, setMAPE] = useState(null);
  const [rmse, setRMSE] = useState(null);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("forecast/", {
          headers: { Authorization: `Token ${token}` },
        });

        const { forecast, lower_conf, upper_conf, MAPE, RMSE, order } = res.data;

        const chartData = forecast.map((item, index) => ({
          date: item.date,
          forecast: item.value,
          lower: lower_conf[index]?.value,
          upper: upper_conf[index]?.value,
        }));

        setData(chartData);
        setMAPE(MAPE);
        setRMSE(RMSE);
        setOrder(order);
      } catch (err) {
        console.log(err);
      }
    };

    fetchForecast();
  }, []);

  const containerStyle = fullWidth
    ? {
        width: "100vw",
        marginLeft: "50%",
        transform: "translateX(-50%)",
        height,
        marginTop: 20,
      }
    : { width: "100%", height, marginTop: 20 };

  if (!data.length) {
    return (
      <div style={{ marginTop: 20 }}>
        <h3>{title}</h3>
        <p style={{ color: "#666" }}>No forecast data available.</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <h3>{title}</h3>
      <p style={{ fontSize: 12, color: "#555" }}>
        MAPE: {mape}% | RMSE: {rmse} | ARIMA Order: [{order?.join(", ")}]
      </p>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip formatter={(value) => (valueFormatter ? valueFormatter(value) : value)} />

          <Area
            type="monotone"
            dataKey="upper"
            stroke={upperColor}
            fill={upperColor}
            fillOpacity={0.1}
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="lower"
            stroke={lowerColor}
            fill={lowerColor}
            fillOpacity={0.1}
            dot={false}
          />

          <Line type="monotone" dataKey="forecast" stroke={forecastColor} strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ForecastChart;
