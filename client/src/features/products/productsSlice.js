import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as productsAPI from "../../api/products";
import { getErrorMessage } from "../../utils/error";

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      return await productsAPI.fetchProducts(params);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchProduct = createAsyncThunk(
  "products/fetchOne",
  async (id, { rejectWithValue }) => {
    try {
      const data = await productsAPI.fetchProduct(id);
      return data.product;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchMyProducts = createAsyncThunk(
  "products/fetchMy",
  async (_, { rejectWithValue }) => {
    try {
      const data = await productsAPI.fetchMyProducts();
      return data.products;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const createProduct = createAsyncThunk(
  "products/create",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await productsAPI.createProduct(formData);
      return data.product;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const data = await productsAPI.updateProduct(id, formData);
      return data.product;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id, { rejectWithValue }) => {
    try {
      await productsAPI.deleteProduct(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const initialState = {
  products: [],
  product: null,
  myProducts: [],
  totalProducts: 0,
  totalPages: 1,
  currentPage: 1,
  status: "idle",
  detailStatus: "idle",
  myProductsStatus: "idle",
  mutationStatus: "idle",
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearProduct: (state) => {
      state.product = null;
      state.detailStatus = "idle";
    },
    clearMyProducts: (state) => {
      state.myProducts = [];
      state.myProductsStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload.products || [];
        state.totalProducts = action.payload.totalProducts || 0;
        state.totalPages = action.payload.totalPages || 1;
        state.currentPage = action.payload.currentPage || 1;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchProduct.pending, (state) => {
        state.detailStatus = "loading";
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.product = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchMyProducts.pending, (state) => {
        state.myProductsStatus = "loading";
      })
      .addCase(fetchMyProducts.fulfilled, (state, action) => {
        state.myProductsStatus = "succeeded";
        state.myProducts = action.payload || [];
      })
      .addCase(fetchMyProducts.rejected, (state, action) => {
        state.myProductsStatus = "failed";
        state.error = action.payload;
      })
      .addCase(createProduct.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.myProducts.unshift(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(updateProduct.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.myProducts = state.myProducts.map((p) =>
          p._id === action.payload._id ? action.payload : p,
        );
        if (state.product?._id === action.payload._id) {
          state.product = action.payload;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.myProducts = state.myProducts.filter((p) => p._id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearProduct, clearMyProducts } = productsSlice.actions;

export default productsSlice.reducer;