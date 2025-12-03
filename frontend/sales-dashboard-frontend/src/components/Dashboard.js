import React, { useState, useEffect, useMemo } from "react";
import { Box, Grid } from "@mui/material";
import KPICard from "./KPICard";
import Charts from "./Charts";
import Filters from "./Filters";
import ForecastChart from "./ForecastChart";
import API from "../api/api";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [filters, setFilters] = useState({});

  const fetchSummary = async (filters = {}) => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("analytics/summary/", {
        headers: { Authorization: `Token ${token}` },
        params: filters,
      });
      setSummary(res.data);
    } catch (err) {
      console.log(err.response);
    }
  };

  useEffect(() => {
    fetchSummary(filters);
  }, [filters]);

  const topProducts = useMemo(() => {
    if (!summary?.top_products) return [];
    return summary.top_products.map((item) => ({
      product: item.product_name || "Unknown",
      total_sold: item.total_sold || 0,
    }));
  }, [summary]);

  const salesByDay = useMemo(() => summary?.sales_by_day || [], [summary]);

  const topClients = useMemo(() => {
    if (!summary?.top_clients) return [];
    return summary.top_clients.map((client) => ({
      client: client.uploaded_by__username || "Unknown",
      total_spent: client.total_spent || 0,
    }));
  }, [summary]);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  if (!summary) return <p>Loading...</p>;

  return (
    <Box sx={{ padding: 2 }}>
      <Filters onFilter={handleFilter} />

      <Grid container spacing={2}>
        <KPICard title="Total Revenue" value={summary.total_revenue} prefix="$" decimals={3} />
        <KPICard title="Total Orders" value={summary.total_orders} decimals={0} />
        <KPICard title="Average Order" value={summary.average_order_value} prefix="$" decimals={3} />
        <KPICard title="Total Quantity" value={summary.total_quantity} decimals={0} />
      </Grid>

      <Grid container spacing={3} mt={1}>
        <Grid item xs={12}>
          <Charts
            title="Top Products"
            data={topProducts}
            xKey="product"
            barKey="total_sold"
            valueFormatter={(val) => Number(val).toFixed(2)}
            height={380}
            fullWidth
          />
        </Grid>

        <Grid item xs={12}>
          <Charts
            title="Top Clients (Total Spent)"
            data={topClients}
            xKey="client"
            barKey="total_spent"
            valueFormatter={(val) => `$${Number(val).toFixed(2)}`}
            barColor="#9c27b0"
            height={380}
            fullWidth
          />
        </Grid>

        <Grid item xs={12}>
          <Charts
            title="Sales by Day"
            data={salesByDay}
            xKey="day"
            barKey="total_sales"
            valueFormatter={(val) => `$${Number(val).toFixed(2)}`}
            barColor="#ff9800"
            height={380}
            fullWidth
          />
        </Grid>

        <Grid item xs={12} ml={4}>
          <ForecastChart 
            title="Sales Forecast"
            xKey="date"
            lineKey="forecast"
            actualKey="actual"
            forecastColor="#1976d2"
            actualColor="#ef5350"
            height={380}
            fullWidth
          />
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;
