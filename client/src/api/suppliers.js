import api from "./axios";

export const fetchSuppliers = () => api.get("/suppliers");

export const fetchSupplier = (id) => api.get(`/suppliers/${id}`);

export const fetchSupplierProfile = () => api.get("/suppliers/profile");

export const createSupplierProfile = (formData) =>
  api.post("/suppliers/profile", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateSupplierProfile = (formData) =>
  api.put("/suppliers/profile", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const fetchSupplierDashboard = () => api.get("/suppliers/dashboard");

export const deleteSupplier = (id) => api.delete(`/suppliers/${id}`);