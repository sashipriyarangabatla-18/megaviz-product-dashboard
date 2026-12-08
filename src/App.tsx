import {
  useEffect,
  useMemo,
  useState,
  useRef,
  lazy,
  Suspense,
} from "react";

import {
  Box,
  Grid,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  TextField,
  MenuItem,
  InputAdornment,
  CircularProgress,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";
import AddIcon from "@mui/icons-material/Add";

import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";

const ProductChart = lazy(
  () => import("./components/ProductChart")
);

import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";
import ProductDetails from "./components/ProductDetails";
import Settings from "./components/Settings";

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
  const mobileOpen = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = mobileOpen;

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

  // Dashboard page
  const DashboardPage = () => (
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

  // Products page
  const ProductsPage = () => (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        pt: { xs: 10, md: 3 },
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Products
          </Typography>

          <Typography color="text.secondary">
            Manage your product inventory.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
        >
          Add Product
        </Button>
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => dispatch(fetchProducts())}
            >
              Retry
            </Button>
          }
        >
          {error}. Please try again.
        </Alert>
      )}

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search name, ID or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4, md: 3 }}>
          <TextField
            select
            fullWidth
            size="small"
            label="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="all">All Categories</MenuItem>

            {Array.from(
              new Set(products.map((product) => product.category))
            ).map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, sm: 4, md: 2 }}>
          <TextField
            select
            fullWidth
            size="small"
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
            <MenuItem value="low">Low Stock</MenuItem>
            <MenuItem value="out">Out of Stock</MenuItem>
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, sm: 4, md: 2 }}>
          <TextField
            select
            fullWidth
            size="small"
            label="Sort By"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="default">Default</MenuItem>
            <MenuItem value="name-asc">Name: A to Z</MenuItem>
            <MenuItem value="name-desc">Name: Z to A</MenuItem>
            <MenuItem value="price-low">Price: Low to High</MenuItem>
            <MenuItem value="price-high">Price: High to Low</MenuItem>
            <MenuItem value="date-new">Newest First</MenuItem>
            <MenuItem value="date-old">Oldest First</MenuItem>
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, md: 2 }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={clearFilters}
            sx={{ height: 40 }}
          >
            Clear Filters
          </Button>
        </Grid>
      </Grid>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Showing {filteredProducts.length} of {products.length} products
      </Typography>

      <ProductTable
        products={filteredProducts}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDeleteDialog}
        onToggle={handleToggle}
      />
    </Box>
  );

  // Categories page
  const CategoriesPage = () => {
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
  };

  return (
    <>
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigation}
        mobileOpen={isMobileMenuOpen}
        onMobileClose={()=> setIsMobileMenuOpen(false)}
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

          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="/products" element={<ProductsPage />} />

          <Route path="/categories" element={<CategoriesPage />} />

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

      <ProductDetails
        open={Boolean(viewProduct)}
        product={viewProduct}
        onClose={() => setViewProduct(null)}
      />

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