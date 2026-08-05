import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import categoriesReducer from "../features/categories/categoriesSlice";
import productsReducer from "../features/products/productsSlice";
import suppliersReducer from "../features/suppliers/suppliersSlice";
import inquiriesReducer from "../features/inquiries/inquiriesSlice";
import adminReducer from "../features/admin/adminSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    categories: categoriesReducer,
    products: productsReducer,
    suppliers: suppliersReducer,
    inquiries: inquiriesReducer,
    admin: adminReducer,
  },
});