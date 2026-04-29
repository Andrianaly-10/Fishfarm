import api from "./api";

// GET
export const getBassins = () => api.get("bassins/");

// CREATE
export const createBassin = (data) => api.post("bassins/", data);

// UPDATE
export const updateBassin = (id, data) =>
  api.put(`bassins/${id}/`, data);

// DELETE
export const deleteBassin = (id) =>
  api.delete(`bassins/${id}/`);