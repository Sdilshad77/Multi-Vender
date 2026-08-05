import api from "./axios";

export const loginUser = (data) => api.post("/auth/login", data);

export const registerUser = (data) => api.post("/auth/register", data);

export const logoutUser = () => api.post("/auth/logout");

export const fetchProfile = () => api.get("/auth/profile");

export const updateProfileUser = (data) => api.put("/auth/profile", data);