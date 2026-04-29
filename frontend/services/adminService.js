import api from "./api";

// ✅ correspond EXACT backend
const BASE = "admin/users/";

// GET
export const getUsers = () => api.get(BASE);

// CREATE
export const createUser = (data) =>
  api.post(BASE, data);

// UPDATE
export const updateUser = (id, data) =>
  api.put(`${BASE}${id}/`, data);

// DELETE
export const deleteUser = (id) =>
  api.delete(`${BASE}${id}/`);