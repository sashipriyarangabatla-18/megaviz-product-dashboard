import { useEffect, useMemo, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";

import type { Product } from "../types/product";

interface ProductFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (product: Product) => void;
  initialProduct: Product | null;
  products: Product[];
}

function ProductForm({
  open,
  onClose,
  onSubmit,
  initialProduct,
  products,
}: ProductFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [sku, setSku] = useState("");
  const [isActive, setIsActive] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showError, setShowError] = useState(false);

  const nextId = useMemo(() => {
    return Math.max(0, ...products.map((product) => product.id)) + 1;
  }, [products]);

  // Reset and populate form
  useEffect(() => {
    if (!open) return;

    if (initialProduct) {
      setTitle(initialProduct.title);
      setDescription(initialProduct.description);
      setCategory(initialProduct.category);
      setPrice(String(initialProduct.price));
      setStock(String(initialProduct.stock));
      setThumbnail(initialProduct.thumbnail);
      setSku(initialProduct.sku ?? "");
      setIsActive(initialProduct.isActive ?? true);
    } else {
      setTitle("");
      setDescription("");
      setCategory("");
      setPrice("");
      setStock("");
      setThumbnail("");
      setSku("");
      setIsActive(true);
    }

    setErrors({});
    setShowError(false);
  }, [open, initialProduct]);

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = "Product name is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!category.trim()) {
      newErrors.category = "Category is required";
    }

    if (
      !price ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      newErrors.price = "Enter a valid price greater than 0";
    }

    if (
      stock === "" ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0
    ) {
      newErrors.stock = "Enter a valid stock quantity";
    }

    if (!thumbnail.trim()) {
      newErrors.thumbnail = "Image URL is required";
    }

    if (!sku.trim()) {
      newErrors.sku = "Please enter SKU manually";
    } else {
      const normalizedSku = sku.trim().toLowerCase();

      const duplicateSku = products.some(
        (product) =>
          product.sku?.trim().toLowerCase() === normalizedSku &&
          product.id !== initialProduct?.id
      );

      if (duplicateSku) {
        newErrors.sku =
          "This SKU already exists. Please enter a unique SKU.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit product
  const handleSubmit = () => {
    if (!validateForm()) {
      setShowError(true);
      return;
    }

    setShowError(false);

    const stockQuantity = Number(stock);

    const product: Product = {
      id: initialProduct?.id ?? nextId,
      title: title.trim(),
      description: description.trim(),
      category,
      price: Number(price),
      stock: stockQuantity,
      thumbnail: thumbnail.trim(),

      isActive,

      availabilityStatus:
        stockQuantity === 0
          ? "Out of Stock"
          : stockQuantity <= 10
            ? "Low Stock"
            : "In Stock",

      sku: sku.trim(),

      createdAt:
        initialProduct?.createdAt ?? new Date().toISOString(),
    };

    onSubmit(product);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      disableRestoreFocus
    >
      <DialogTitle>
        {initialProduct ? "Edit Product" : "Add New Product"}
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid size={12}>
            <TextField
              fullWidth
              label="Product Name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              error={Boolean(errors.title)}
              helperText={errors.title}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              label="SKU"
              value={sku}
              placeholder="Enter SKU manually"
              autoComplete="off"
              onChange={(e) => {
                setSku(e.target.value);
                setErrors((prev) => ({
                  ...prev,
                  sku: "",
                }));
              }}
              error={Boolean(errors.sku)}
              helperText={errors.sku || "Enter your own SKU number"}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              error={Boolean(errors.description)}
              helperText={errors.description}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              select
              fullWidth
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              error={Boolean(errors.category)}
              helperText={errors.category}
            >
              {[
                "beauty",
                "fragrances",
                "furniture",
                "groceries",
                "home-decoration",
                "kitchen-accessories",
                "laptops",
                "mens-shirts",
                "mens-shoes",
                "mens-watches",
                "mobile-accessories",
                "motorcycle",
                "skin-care",
                "smartphones",
                "sports-accessories",
                "sunglasses",
                "tablets",
                "tops",
                "vehicle",
                "womens-bags",
                "womens-dresses",
                "womens-jewellery",
                "womens-shoes",
                "womens-watches",
              ].map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              type="number"
              label="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              error={Boolean(errors.price)}
              helperText={errors.price}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              type="number"
              label="Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              error={Boolean(errors.stock)}
              helperText={errors.stock}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              select
              fullWidth
              label="Product Status"
              value={isActive ? "active" : "inactive"}
              onChange={(e) =>
                setIsActive(e.target.value === "active")
              }
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              label="Thumbnail URL"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              error={Boolean(errors.thumbnail)}
              helperText={errors.thumbnail}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>

        <Button variant="contained" onClick={handleSubmit}>
          {initialProduct ? "Update Product" : "Add Product"}
        </Button>
      </DialogActions>

      <Snackbar
        open={showError}
        autoHideDuration={3000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setShowError(false)}
        >
          Please correct the errors in the form.
        </Alert>
      </Snackbar>
    </Dialog>
  );
}

export default ProductForm;