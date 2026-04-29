import api from "./api";

export const getVentes = () => api.get("ventes/");
export const createVente = (data) => api.post("ventes/", data);
export const deleteVente = (id) => api.delete(`ventes/${id}/`);
export const updateVente = (id, data) =>
  api.put(`ventes/${id}/`, data);