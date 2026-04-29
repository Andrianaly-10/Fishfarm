import api from "./api";

export const getPoissons = () => api.get("poissons/");
export const createPoisson = (data) => api.post("poissons/", data);
export const deletePoisson = (id) => api.delete(`poissons/${id}/`);

// ✅ AJOUT
export const updatePoisson = (id, data) =>
  api.put(`poissons/${id}/`, data);