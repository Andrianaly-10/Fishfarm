import api from "./api";

// 🔐 LOGIN
export const login = async (username, password) => {
  try {
    const res = await api.post("login/", { username, password });

    // 🔥 sauvegarde token
    localStorage.setItem("token", res.data.access);

    return res.data;

  } catch (error) {
    console.error("ERREUR BACKEND 👉", error.response?.data);
    throw error;
  }
};

// 🔐 PROFIL (ROLE)
export const getProfile = async () => {
  try {
    const res = await api.get("profile/"); // ✅ BON

    return res;

  } catch (error) {
    console.error("Erreur API PROFILE 👉", error.response?.data);
    throw error;
  }
};