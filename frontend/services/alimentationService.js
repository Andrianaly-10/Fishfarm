import api from "./api";

export const getAlimentations = () => api.get("alimentations/");
export const createAlimentation = (data) => api.post("alimentations/", data);
export const deleteAlimentation = (id) =>
  api.delete(`alimentations/${id}/`);
export const updateAlimentation = (id, data) =>
    api.put(`alimentations/${id}/`, data);