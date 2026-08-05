import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as suppliersAPI from "../../api/suppliers";
import { getErrorMessage } from "../../utils/error";

export const fetchSuppliers = createAsyncThunk(
  "suppliers/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const data = await suppliersAPI.fetchSuppliers();
      return data.suppliers;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchSupplier = createAsyncThunk(
  "suppliers/fetchOne",
  async (id, { rejectWithValue }) => {
    try {
      const data = await suppliersAPI.fetchSupplier(id);
      return data.supplier;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchSupplierProfile = createAsyncThunk(
  "suppliers/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const data = await suppliersAPI.fetchSupplierProfile();
      return data.profile;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const createSupplierProfile = createAsyncThunk(
  "suppliers/createProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await suppliersAPI.createSupplierProfile(formData);
      return data.profile;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const updateSupplierProfile = createAsyncThunk(
  "suppliers/updateProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await suppliersAPI.updateSupplierProfile(formData);
      return data.profile;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchSupplierDashboard = createAsyncThunk(
  "suppliers/fetchDashboard",
  async (_, { rejectWithValue }) => {
    try {
      const data = await suppliersAPI.fetchSupplierDashboard();
      return data.dashboard;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const initialState = {
  suppliers: [],
  supplier: null,
  profile: null,
  profileExists: false,
  dashboard: null,
  status: "idle",
  detailStatus: "idle",
  profileStatus: "idle",
  dashboardStatus: "idle",
  mutationStatus: "idle",
  error: null,
};

const suppliersSlice = createSlice({
  name: "suppliers",
  initialState,
  reducers: {
    clearSupplier: (state) => {
      state.supplier = null;
      state.detailStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.suppliers = action.payload || [];
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchSupplier.pending, (state) => {
        state.detailStatus = "loading";
      })
      .addCase(fetchSupplier.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.supplier = action.payload;
      })
      .addCase(fetchSupplier.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchSupplierProfile.pending, (state) => {
        state.profileStatus = "loading";
      })
      .addCase(fetchSupplierProfile.fulfilled, (state, action) => {
        state.profileStatus = "succeeded";
        state.profile = action.payload;
        state.profileExists = true;
      })
      .addCase(fetchSupplierProfile.rejected, (state) => {
        state.profileStatus = "succeeded";
        state.profile = null;
        state.profileExists = false;
      })
      .addCase(createSupplierProfile.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(createSupplierProfile.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.profile = action.payload;
        state.profileExists = true;
      })
      .addCase(createSupplierProfile.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(updateSupplierProfile.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(updateSupplierProfile.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.profile = action.payload;
        state.profileExists = true;
      })
      .addCase(updateSupplierProfile.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchSupplierDashboard.pending, (state) => {
        state.dashboardStatus = "loading";
      })
      .addCase(fetchSupplierDashboard.fulfilled, (state, action) => {
        state.dashboardStatus = "succeeded";
        state.dashboard = action.payload;
      })
      .addCase(fetchSupplierDashboard.rejected, (state, action) => {
        state.dashboardStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearSupplier } = suppliersSlice.actions;

export default suppliersSlice.reducer;