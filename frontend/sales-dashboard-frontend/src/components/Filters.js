import React, { useState, useEffect } from "react";
import { Box, TextField, Button, MenuItem } from "@mui/material";
import API from "../api/api";

function Filters({ onFilter }) {
  const [date, setDate] = useState("");
  const [product, setProduct] = useState("");
  const [products, setProducts] = useState([]);

  // Fetch existing products from SalesData
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("analytics/products/", {
          headers: { Authorization: `Token ${token}` },
        });
        setProducts(res.data);
      } catch (err) {
        console.log(err.response);
      }
    };

    fetchProducts();
  }, []);

  const handleApply = () => {
    const currentFilters = {};
    if (date) currentFilters.date = date;
    if (product) currentFilters.product = product;
    onFilter(currentFilters);
  };

  const handleReset = () => {
    setDate("");
    setProduct("");
    onFilter({});
  };

  return (
    <Box display="flex" gap={2} flexWrap="wrap" mb={2}>
      <TextField
        label="Date"
        type="date"
        InputLabelProps={{ shrink: true }}
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <TextField
        label="Product"
        select
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">All</MenuItem>
        {products.map((p) => (
          <MenuItem key={p.product} value={p.product}>
            {p.product}
          </MenuItem>
        ))}
      </TextField>

      <Button variant="contained" color="primary" onClick={handleApply}>
        Apply
      </Button>
      <Button variant="outlined" onClick={handleReset}>
        Reset
      </Button>
    </Box>
  );
}

export default Filters;
