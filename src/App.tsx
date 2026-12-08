import {
  useEffect,
  useMemo,
  useState,
  useRef,
} from "react";

import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from "@mui/material";

import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductDetails from "./components/ProductDetails";
import Settings from "./components/Settings";

import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";

import { useAppDispatch, useAppSelector } from "./app/hooks";

import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  toggleProductStatus,
} from "./features/products/productSlice";

import type { Product } from "./types/product";

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { products, loading, error } = useAppSelector(
    (state) => state.products
  );

  const [formOpen, setFormOpen] = useState(false);

  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);

  const [viewProduct, setViewProduct] =
    useState<Product | null>(null);

  const [deleteTarget, setDeleteTarget] =
    useState<Product | null>(null);

  const [notification, setNotification] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // Determine active sidebar page from URL
  const activePage =
    location.pathname === "/products"
      ? "Products"
      : location.pathname === "/categories"
        ? "Categories"
        : location.pathname === "/settings"
          ? "Settings"
          : "Dashboard";

  // Fetch products
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Remove focus from the clicked button before opening a dialog
  const blurActiveElement = () => {
    const activeElement = document.activeElement;

    if (activeElement instanceof HTMLElement) {
      activeElement.blur();
    }
  };

  // Navigate from sidebar
  const handleNavigation = (page: string) => {
    const routes: Record<string, string> = {
      Dashboard: "/dashboard",
      Products: "/products",
      Categories: "/categories",
      Settings: "/settings",
    };

    navigate(routes[page] || "/dashboard");
  };

  // Summary calculations
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;

  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size;

  // Search, filtering and sorting
  const filteredProducts = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    const isNumericSearch =
      searchValue !== "" && /^\d+$/.test(searchValue);

    let result = products.filter((product) => {
      const matchesSearch = isNumericSearch
        ? product.id === Number(searchValue)
        : product.title.toLowerCase().includes(searchValue) ||
          product.category.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "all" ||
        product.category === categoryFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && product.isActive) ||
        (statusFilter === "inactive" && !product.isActive) ||
        (statusFilter === "out" && product.stock === 0) ||
        (statusFilter === "low" &&
          product.stock > 0 &&
          product.stock <= 10);

      return matchesSearch && matchesCategory && matchesStatus;
    });

    result = [...result];

    switch (sortBy) {
      case "name-asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "name-desc":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;

      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "date-new":
        result.sort(
          (a, b) =>
            (b.createdAt
              ? new Date(b.createdAt).getTime()
              : b.id) -
            (a.createdAt
              ? new Date(a.createdAt).getTime()
              : a.id)
        );
        break;

      case "date-old":
        result.sort(
          (a, b) =>
            (a.createdAt
              ? new Date(a.createdAt).getTime()
              : a.id) -
            (b.createdAt
              ? new Date(b.createdAt).getTime()
              : b.id)
        );
        break;
    }

    return result;
  }, [products, search, categoryFilter, statusFilter, sortBy]);

  // Add or update product
  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      dispatch(updateProduct(product));
      setNotification("Product updated successfully!");
    } else {
      dispatch(addProduct(product));
      setNotification("Product added successfully!");
    }

    setEditingProduct(null);
    setFormOpen(false);
  };

  // View product
  const handleView = (product: Product) => {
    blurActiveElement();
    setViewProduct(product);
  };

  // Edit product
  const handleEdit = (product: Product) => {
    blurActiveElement();
    setEditingProduct(product);
    setFormOpen(true);
  };

  // Add product
  const handleAdd = () => {
    blurActiveElement();
    setEditingProduct(null);
    setFormOpen(true);
  };

  // Open delete confirmation
  const handleDeleteDialog = (product: Product) => {
    blurActiveElement();
    setDeleteTarget(product);
  };

  // Delete product
  const handleDelete = () => {
    if (deleteTarget) {
      dispatch(deleteProduct(deleteTarget.id));
      setDeleteTarget(null);
      setNotification("Product deleted successfully!");
    }
  };

  // Activate or deactivate product
  const handleToggle = (id: number) => {
    blurActiveElement();
    dispatch(toggleProductStatus(id));
    setNotification("Product status updated!");
  };

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("all");
    setStatusFilter("all");
    setSortBy("default");
  };

  return (
    <>
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigation}
        mobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
        menuButtonRef={menuButtonRef}
      />

      <Box
        sx={{
          ml: { xs: 0, md: "250px" },
          width: { xs: "100%", md: "calc(100% - 250px)" },
          minHeight: "100vh",
          minWidth: 0,
          overflowX: "hidden",
          boxSizing: "border-box",
        }}
      >
        <Header
          onMenuClick={() => setIsMobileMenuOpen(true)}
          menuButtonRef={menuButtonRef}
        />

        <Routes>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route
            path="/dashboard"
            element={
              <DashboardPage
                totalProducts={totalProducts}
                activeProducts={activeProducts}
                outOfStock={outOfStock}
                totalCategories={totalCategories}
              />
            }
          />

          <Route
            path="/products"
            element={
              <ProductsPage
                products={products}
                filteredProducts={filteredProducts}
                loading={loading}
                error={error}
                search={search}
                setSearch={setSearch}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
                clearFilters={clearFilters}
                onRetry={() => dispatch(fetchProducts())}
                onAdd={handleAdd}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDeleteDialog}
                onToggle={handleToggle}
              />
            }
          />

          <Route
            path="/categories"
            element={
              <CategoriesPage
                products={products}
                loading={loading}
                setCategoryFilter={setCategoryFilter}
              />
            }
          />

          <Route
            path="/settings"
            element={
              <Box sx={{ pt: { xs: 8, md: 0 } }}>
                <Settings />
              </Box>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
        </Routes>
      </Box>

      {/* Add/Edit Product Form */}
      <ProductForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleSaveProduct}
        initialProduct={editingProduct}
        products={products}
      />

      {/* Product Details */}
      <ProductDetails
        open={Boolean(viewProduct)}
        product={viewProduct}
        onClose={() => setViewProduct(null)}
      />

      {/* Delete Confirmation */}
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
      >
        <DialogTitle>Delete Product?</DialogTitle>

        <DialogContent>
          Are you sure you want to delete{" "}
          <b>{deleteTarget?.title}</b>?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notifications */}
      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={3000}
        onClose={() => setNotification("")}
      >
        <Alert
          severity="success"
          onClose={() => setNotification("")}
        >
          {notification}
        </Alert>
      </Snackbar>
    </>
  );
}

export default App;