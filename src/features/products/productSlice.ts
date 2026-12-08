import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Product } from "../../types/product";
import { getProducts } from "../../services/productService";

const STORAGE_KEY = "megaviz_products";

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

// Calculate stock availability independently
const getStockStatus = (stock: number): string => {
  if (stock === 0) return "Out of Stock";
  if (stock <= 10) return "Low Stock";
  return "In Stock";
};

// Migrate old products to the new structure
const migrateProducts = (products: Product[]): Product[] => {
  return products.map((product) => {
    const oldStatus = product.availabilityStatus;

    return {
      ...product,

      // Preserve existing inactive products
      isActive:
        typeof product.isActive === "boolean"
          ? product.isActive
          : oldStatus !== "Inactive",

      // Recalculate stock status independently
      availabilityStatus: getStockStatus(product.stock),
    };
  });
};

// Read saved products
const getSavedProducts = (): Product[] => {
  try {
    const savedProducts = localStorage.getItem(STORAGE_KEY);

    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts);

      if (Array.isArray(parsedProducts)) {
        return migrateProducts(parsedProducts);
      }
    }
  } catch (error) {
    console.error("Error reading products from localStorage:", error);
  }

  return [];
};

// Save products
const saveProducts = (products: Product[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error("Error saving products:", error);
  }
};

const initialState: ProductState = {
  products: getSavedProducts(),
  loading: false,
  error: null,
};

// Fetch products
export const fetchProducts = createAsyncThunk<Product[]>(
  "products/fetchProducts",
  async () => {
    const savedProducts = getSavedProducts();

    if (savedProducts.length > 0) {
      return savedProducts;
    }

    const response = await getProducts();

    return migrateProducts(response.products);
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    // Add product
    addProduct: (state, action: PayloadAction<Product>) => {
      const product = {
        ...action.payload,
        isActive: action.payload.isActive ?? true,
        availabilityStatus: getStockStatus(action.payload.stock),
      };

      state.products.push(product);
      saveProducts(state.products);
    },

    // Update product
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(
        (product) => product.id === action.payload.id
      );

      if (index !== -1) {
        state.products[index] = {
          ...action.payload,
          availabilityStatus: getStockStatus(action.payload.stock),
        };
      }

      saveProducts(state.products);
    },

    // Delete product
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );

      saveProducts(state.products);
    },

    // Activate or deactivate product
    toggleProductStatus: (state, action: PayloadAction<number>) => {
      const product = state.products.find(
        (item) => item.id === action.payload
      );

      if (product) {
        product.isActive = !product.isActive;
      }

      saveProducts(state.products);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = migrateProducts(action.payload);
        saveProducts(state.products);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message || "Failed to fetch products";
      });
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  toggleProductStatus,
} = productSlice.actions;

export default productSlice.reducer;