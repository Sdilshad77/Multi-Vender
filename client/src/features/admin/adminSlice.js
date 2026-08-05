import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as adminAPI from "../../api/admin";
import { getErrorMessage } from "../../utils/error";

export const fetchAdminDashboard = createAsyncThunk(
  "admin/fetchDashboard",
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminAPI.fetchAdminDashboard();
      return data.dashboard;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchAllUsers = createAsyncThunk(
  "admin/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminAPI.fetchAllUsers();
      return data.users;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const toggleBlockUser = createAsyncThunk(
  "admin/blockUser",
  async ({ id, blocked }, { rejectWithValue }) => {
    try {
      const data = blocked
        ? await adminAPI.unblockUser(id)
        : await adminAPI.blockUser(id);
      return data.user;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchAllSuppliers = createAsyncThunk(
  "admin/fetchSuppliers",
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminAPI.fetchAllSuppliers();
      return data.suppliers;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const approveSupplier = createAsyncThunk(
  "admin/approveSupplier",
  async (id, { rejectWithValue }) => {
    try {
      const data = await adminAPI.approveSupplier(id);
      return data.supplier;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const rejectSupplier = createAsyncThunk(
  "admin/rejectSupplier",
  async (id, { rejectWithValue }) => {
    try {
      const data = await adminAPI.rejectSupplier(id);
      return data.supplier;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const deleteSupplier = createAsyncThunk(
  "admin/deleteSupplier",
  async (id, { rejectWithValue }) => {
    try {
      await adminAPI.deleteSupplier(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchAllProducts = createAsyncThunk(
  "admin/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminAPI.fetchAllProducts();
      return data.products;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const deleteProductByAdmin = createAsyncThunk(
  "admin/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      await adminAPI.deleteProductByAdmin(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const initialState = {
  dashboard: null,
  users: [],
  suppliers: [],
  products: [],
  dashboardStatus: "idle",
  usersStatus: "idle",
  suppliersStatus: "idle",
  productsStatus: "idle",
  mutationStatus: "idle",
  error: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboard.pending, (state) => {
        state.dashboardStatus = "loading";
      })
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
        state.dashboardStatus = "succeeded";
        state.dashboard = action.payload;
      })
      .addCase(fetchAdminDashboard.rejected, (state, action) => {
        state.dashboardStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchAllUsers.pending, (state) => {
        state.usersStatus = "loading";
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.usersStatus = "succeeded";
        state.users = action.payload || [];
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.usersStatus = "failed";
        state.error = action.payload;
      })
      .addCase(toggleBlockUser.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(toggleBlockUser.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.users = state.users.map((u) =>
          u._id === action.payload._id ? action.payload : u,
        );
      })
      .addCase(toggleBlockUser.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchAllSuppliers.pending, (state) => {
        state.suppliersStatus = "loading";
      })
      .addCase(fetchAllSuppliers.fulfilled, (state, action) => {
        state.suppliersStatus = "succeeded";
        state.suppliers = action.payload || [];
      })
      .addCase(fetchAllSuppliers.rejected, (state, action) => {
        state.suppliersStatus = "failed";
        state.error = action.payload;
      })
      .addCase(approveSupplier.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(approveSupplier.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.suppliers = state.suppliers.map((s) =>
          s._id === action.payload._id ? action.payload : s,
        );
      })
      .addCase(approveSupplier.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(rejectSupplier.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(rejectSupplier.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.suppliers = state.suppliers.map((s) =>
          s._id === action.payload._id ? action.payload : s,
        );
      })
      .addCase(rejectSupplier.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(deleteSupplier.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(deleteSupplier.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.suppliers = state.suppliers.filter((s) => s._id !== action.payload);
      })
      .addCase(deleteSupplier.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchAllProducts.pending, (state) => {
        state.productsStatus = "loading";
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.productsStatus = "succeeded";
        state.products = action.payload || [];
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.productsStatus = "failed";
        state.error = action.payload;
      })
      .addCase(deleteProductByAdmin.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(deleteProductByAdmin.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.products = state.products.filter((p) => p._id !== action.payload);
      })
      .addCase(deleteProductByAdmin.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      });
  },
});

export default adminSlice.reducer;