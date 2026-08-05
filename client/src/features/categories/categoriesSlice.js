import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as categoriesAPI from "../../api/categories";
import { getErrorMessage } from "../../utils/error";

export const fetchCategories = createAsyncThunk(
  "categories/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const data = await categoriesAPI.fetchCategories();
      return data.categories;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const createCategory = createAsyncThunk(
  "categories/create",
  async (payload, { rejectWithValue }) => {
    try {
      const data = await categoriesAPI.createCategory(payload);
      return data.category;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const updateCategory = createAsyncThunk(
  "categories/update",
  async ({ id, name }, { rejectWithValue }) => {
    try {
      const data = await categoriesAPI.updateCategory(id, { name });
      return data.category;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const deleteCategory = createAsyncThunk(
  "categories/delete",
  async (id, { rejectWithValue }) => {
    try {
      await categoriesAPI.deleteCategory(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const initialState = {
  categories: [],
  status: "idle",
  mutationStatus: "idle",
  error: null,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.categories = action.payload || [];
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createCategory.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.categories.unshift(action.payload);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(updateCategory.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.categories = state.categories.map((c) =>
          c._id === action.payload._id ? action.payload : c,
        );
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(deleteCategory.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.categories = state.categories.filter((c) => c._id !== action.payload);
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      });
  },
});

export default categoriesSlice.reducer;