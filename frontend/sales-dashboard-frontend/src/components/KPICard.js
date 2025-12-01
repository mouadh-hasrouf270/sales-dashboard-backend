import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

function KPICard({ title, value, prefix = "", suffix = "", decimals = 3 }) {
  let displayValue = value;

  if (typeof value === "number" && Number.isFinite(value)) {
    const precision = typeof decimals === "number" ? decimals : 3;
    displayValue = value.toFixed(precision);
  }

  return (
    <Card sx={{ minWidth: 200, margin: 1, flex: 1 }}>
      <CardContent>
        <Typography variant="subtitle1" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h5" mt={1}>
          {`${prefix}${displayValue}${suffix}`}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default KPICard;
