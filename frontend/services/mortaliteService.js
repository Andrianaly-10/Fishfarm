import api from "./api";

export const getMortalites = () => api.get("mortalites/");
export const createMortalite = (data) => api.post("mortalites/", data);
export const deleteMortalite = (id) =>
  api.delete(`mortalites/${id}/`);
export const updateMortalite = (id, data) =>
  api.put(`mortalites/${id}/`, data);