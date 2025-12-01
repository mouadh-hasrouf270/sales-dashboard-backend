import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Charts({
  title,
  data = [],
  xKey,
  barKey,
  barColor = "#1976d2",
  valueFormatter,
  height = 320,
  fullWidth = false,
}) {
  const formattedData = Array.isArray(data) ? data : [];

  if (!formattedData.length) {
    return (
      <div style={{ marginTop: 20 }}>
        <h3>{title}</h3>
        <p style={{ color: "#666" }}>No data available for this period.</p>
      </div>
    );
  }

  const containerStyle = fullWidth
    ? {
        width: "100vw",
        marginLeft: "50%",
        transform: "translateX(-50%)",
        height,
        marginTop: 20,
      }
    : { width: "100%", height, marginTop: 20 };

  return (
    <div style={containerStyle}>
      <h3>{title}</h3>
      <ResponsiveContainer>
        <BarChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip
            formatter={(value) =>
              valueFormatter ? valueFormatter(value) : value
            }
          />
          <Bar dataKey={barKey} fill={barColor} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Charts;  