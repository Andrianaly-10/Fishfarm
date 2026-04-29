import api from "./api";

// ✅ CORRIGÉ : "stocks/" (avec S)
export const getStock = () => api.get("stocks/");

// ✅ CREATE
export const createStock = (data) => api.post("stocks/", data);

// ✅ DELETE
export const deleteStock = (id) => api.delete(`stocks/${id}/`);

// ✅ UPDATE
export const updateStock = (id, data) =>
  api.put(`stocks/${id}/`, data);