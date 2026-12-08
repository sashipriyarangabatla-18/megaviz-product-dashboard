import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useAppSelector } from "../app/hooks";

function ProductChart() {
  // Get products from Redux
  const products = useAppSelector(
    (state) => state.products.products ?? []
  );

  // Group products by category
  const categoryData = Object.values(
    products.reduce(
      (acc, product) => {
        const category = product.category || "Other";

        if (!acc[category]) {
          acc[category] = {
            category,
            count: 0,
          };
        }

        acc[category].count++;

        return acc;
      },
      {} as Record<string, { category: string; count: number }>
    )
  );

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #e5e7eb",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, mb: 1 }}
        >
          Product Statistics
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Number of products in each category
        </Typography>

        {categoryData.length === 0 ? (
          <Typography color="text.secondary">
            No product data available.
          </Typography>
        ) : (
          <Box sx={{ width: "100%", height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                margin={{
                  top: 10,
                  right: 20,
                  left: 0,
                  bottom: 50,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="category"
                  angle={-30}
                  textAnchor="end"
                  interval={0}
                  tick={{ fontSize: 11 }}
                />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Bar
                  dataKey="count"
                  name="Products"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default ProductChart;