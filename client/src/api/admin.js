import api from "./axios";

export const fetchAdminDashboard = () => api.get("/admin/dashboard");

export const fetchAllUsers = () => api.get("/admin/users");

export const blockUser = (id) => api.put(`/admin/users/${id}/block`);

export const unblockUser = (id) => api.put(`/admin/users/${id}/unblock`);

export const fetchAllSuppliers = () => api.get("/admin/suppliers");

export const approveSupplier = (id) => api.put(`/admin/suppliers/${id}/approve`);

export const rejectSupplier = (id) => api.put(`/admin/suppliers/${id}/reject`);

export const fetchAllProducts = () => api.get("/admin/products");

export const deleteProductByAdmin = (id) => api.delete(`/admin/products/${id}`);

export { deleteSupplier } from "./suppliers";