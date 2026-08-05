import api from "./axios";

export const createInquiry = (data) => api.post("/inquiries", data);

export const fetchMyInquiries = () => api.get("/inquiries/my");

export const fetchSupplierInquiries = () => api.get("/inquiries/supplier");

export const replyToInquiry = (id, data) => api.put(`/inquiries/${id}/reply`, data);

export const updateInquiryStatus = (id, status) => api.put(`/inquiries/${id}/status`, { status });