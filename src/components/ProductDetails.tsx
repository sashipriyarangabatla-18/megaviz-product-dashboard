import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Avatar,
  Stack,
  Chip,
  Divider,
} from "@mui/material";

import type { Product } from "../types/product";

interface ProductDetailsProps {
  open: boolean;
  product: Product | null;
  onClose: () => void;
}

function ProductDetails({
  open,
  product,
  onClose,
}: ProductDetailsProps) {
  if (!product) return null;

  // Product activation status
  const productStatus = product.isActive ? "Active" : "Inactive";

  // Stock availability status
  const stockStatus =
    product.stock === 0
      ? "Out of Stock"
      : product.stock <= 10
      ? "Low Stock"
      : "In Stock";

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Product Details</DialogTitle>

      <DialogContent>
        <Stack
          spacing={2}
          sx={{
            alignItems: "center",
            mb: 3,
            mt: 1,
          }}
        >
          <Avatar
            src={product.thumbnail}
            variant="rounded"
            sx={{ width: 120, height: 120 }}
          />

          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {product.title}
          </Typography>
        </Stack>

        <Stack spacing={2}>
          <Typography>
            <b>Product ID:</b> {product.id}
          </Typography>

          <Typography>
            <b>SKU:</b> {product.sku || "Not assigned"}
          </Typography>

          <Typography>
            <b>Category:</b> {product.category}
          </Typography>

          <Typography>
            <b>Description:</b> {product.description}
          </Typography>

          <Typography>
            <b>Price:</b> ${product.price}
          </Typography>

          <Typography>
            <b>Available Stock:</b> {product.stock}
          </Typography>

          <Divider />

          <Stack
            direction="row"
            spacing={2}
            sx={{
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Typography sx={{fontWeight:600}}>
              Product Status:
            </Typography>

            <Chip
              label={productStatus}
              color={product.isActive ? "success" : "error"}
              size="small"
            />
          </Stack>

          <Stack
            direction="row"
            spacing={2}
            sx={{
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Typography sx={{fontWeight:600}}>
              Stock Status:
            </Typography>

            <Chip
              label={stockStatus}
              color={
                product.stock === 0
                  ? "error"
                  : product.stock <= 10
                  ? "warning"
                  : "success"
              }
              size="small"
            />
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default ProductDetails;