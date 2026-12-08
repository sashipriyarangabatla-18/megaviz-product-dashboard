import { Box, Grid, Typography, CircularProgress } from "@mui/material";
import { lazy, Suspense } from "react";

import SummaryCard from "../components/SummaryCard";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";

const ProductChart = lazy(
  () => import("../components/ProductChart")
);

interface DashboardPageProps {
  totalProducts: number;
  activeProducts: number;
  outOfStock: number;
  totalCategories: number;
}

function DashboardPage({
  totalProducts,
  activeProducts,
  outOfStock,
  totalCategories,
}: DashboardPageProps) {
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, pt: { xs: 10, md: 4 } }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        Welcome Back!
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Here's what's happening with your products today.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Total Products"
            value={totalProducts}
            icon={<Inventory2Icon />}
            color="#2563eb"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Active Products"
            value={activeProducts}
            icon={<CheckCircleIcon />}
            color="#16a34a"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Out of Stock"
            value={outOfStock}
            icon={<RemoveShoppingCartIcon />}
            color="#dc2626"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Total Categories"
            value={totalCategories}
            icon={<CategoryIcon />}
            color="#9333ea"
          />
        </Grid>
      </Grid>

      <Box sx={{ mb: 4 }}>
        <Suspense
          fallback={
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: 250,
              }}
            >
              <CircularProgress />
            </Box>
          }
        >
          <ProductChart />
        </Suspense>
      </Box>
    </Box>
  );
}

export default DashboardPage;