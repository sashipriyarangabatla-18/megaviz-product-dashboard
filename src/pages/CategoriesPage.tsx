import {
  Box,
  Grid,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";

import CategoryIcon from "@mui/icons-material/Category";
import { useNavigate } from "react-router-dom";

import type { Product } from "../types/product";

interface CategoriesPageProps {
  products: Product[];
  loading: boolean;
  setCategoryFilter: (category: string) => void;
}

function CategoriesPage({
  products,
  loading,
  setCategoryFilter,
}: CategoriesPageProps) {
  const navigate = useNavigate();

  const categories = Array.from(
    new Set(products.map((product) => product.category))
  );

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, pt: { xs: 10, md: 4 } }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        Categories
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        View your product categories and their inventory.
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
        <Grid container spacing={3}>
          {categories.map((category) => {
            const count = products.filter(
              (product) => product.category === category
            ).length;

            return (
              <Grid
                key={category}
                size={{ xs: 12, sm: 6, md: 4 }}
              >
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    border: "1px solid #e5e7eb",
                    backgroundColor: "#ffffff",
                  }}
                >
                  <CategoryIcon
                    sx={{ fontSize: 35, color: "#2563eb", mb: 1 }}
                  />

                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {category}
                  </Typography>

                  <Typography color="text.secondary">
                    {count} {count === 1 ? "product" : "products"}
                  </Typography>

                  <Button
                    sx={{ mt: 2 }}
                    onClick={() => {
                      setCategoryFilter(category);
                      navigate("/products");
                    }}
                  >
                    View Products
                  </Button>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}

export default CategoriesPage;