import api from "./axios";

export const fetchProducts = (params) => {
  const query = { ...params };
  if (query.search) {
    query.keyword = query.search;
    delete query.search;
  }
  return api.get("/products", { params: query });
};

export const fetchProduct = (id) => api.get(`/products/${id}`);

export const fetchMyProducts = () => api.get("/products/my-products");

export const createProduct = (formData) =>
  api.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateProduct = (id, formData) =>
  api.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteProduct = (id) => api.delete(`/products/${id}`);