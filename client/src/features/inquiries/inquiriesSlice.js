import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as inquiriesAPI from "../../api/inquiries";
import { getErrorMessage } from "../../utils/error";

export const createInquiry = createAsyncThunk(
  "inquiries/create",
  async (payload, { rejectWithValue }) => {
    try {
      const data = await inquiriesAPI.createInquiry(payload);
      return data.inquiry;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchMyInquiries = createAsyncThunk(
  "inquiries/fetchMy",
  async (_, { rejectWithValue }) => {
    try {
      const data = await inquiriesAPI.fetchMyInquiries();
      return data.inquiries;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const fetchSupplierInquiries = createAsyncThunk(
  "inquiries/fetchSupplier",
  async (_, { rejectWithValue }) => {
    try {
      const data = await inquiriesAPI.fetchSupplierInquiries();
      return data.inquiries;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const replyToInquiry = createAsyncThunk(
  "inquiries/reply",
  async ({ id, reply }, { rejectWithValue }) => {
    try {
      const data = await inquiriesAPI.replyToInquiry(id, { reply });
      return data.inquiry;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

export const updateInquiryStatus = createAsyncThunk(
  "inquiries/updateStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const data = await inquiriesAPI.updateInquiryStatus(id, status);
      return data.inquiry;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const initialState = {
  myInquiries: [],
  supplierInquiries: [],
  myStatus: "idle",
  supplierStatus: "idle",
  mutationStatus: "idle",
  error: null,
};

const inquiriesSlice = createSlice({
  name: "inquiries",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createInquiry.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(createInquiry.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.myInquiries.unshift(action.payload);
      })
      .addCase(createInquiry.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchMyInquiries.pending, (state) => {
        state.myStatus = "loading";
      })
      .addCase(fetchMyInquiries.fulfilled, (state, action) => {
        state.myStatus = "succeeded";
        state.myInquiries = action.payload || [];
      })
      .addCase(fetchMyInquiries.rejected, (state, action) => {
        state.myStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchSupplierInquiries.pending, (state) => {
        state.supplierStatus = "loading";
      })
      .addCase(fetchSupplierInquiries.fulfilled, (state, action) => {
        state.supplierStatus = "succeeded";
        state.supplierInquiries = action.payload || [];
      })
      .addCase(fetchSupplierInquiries.rejected, (state, action) => {
        state.supplierStatus = "failed";
        state.error = action.payload;
      })
      .addCase(replyToInquiry.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(replyToInquiry.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.supplierInquiries = state.supplierInquiries.map((i) =>
          i._id === action.payload._id ? action.payload : i,
        );
      })
      .addCase(replyToInquiry.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })
      .addCase(updateInquiryStatus.pending, (state) => {
        state.mutationStatus = "loading";
      })
      .addCase(updateInquiryStatus.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.supplierInquiries = state.supplierInquiries.map((i) =>
          i._id === action.payload._id ? action.payload : i,
        );
        state.myInquiries = state.myInquiries.map((i) =>
          i._id === action.payload._id ? action.payload : i,
        );
      })
      .addCase(updateInquiryStatus.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      });
  },
});

export default inquiriesSlice.reducer;