"use client";

import { useEffect, useState } from "react";
import {
  getUsers,
  deleteUser,
  createUser,
  updateUser,
} from "@/services/adminService";
import api from "@/services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [cooperatives, setCooperatives] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "eleveur",
    cooperative: "",
  });

  useEffect(() => {
    fetchUsers();
    fetchCooperatives();
  }, []);

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const fetchCooperatives = async () => {
    try {
      const res = await api.get("cooperatives/");
      setCooperatives(res.data);
    } catch (err) {
      console.error("Erreur coopératives", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await updateUser(editingId, form);
      } else {
        await createUser(form);
      }
      resetForm();
      fetchUsers();
    } catch (err) {
      alert("Erreur lors de l'enregistrement");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setForm({
      username: user.username,
      email: user.email,
      password: "",
      role: user.role,
      cooperative: user.cooperative?.id || "",
    });
    setEditingId(user.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("🗑️ Supprimer cet utilisateur ?")) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  const resetForm = () => {
    setForm({
      username: "",
      email: "",
      password: "",
      role: "eleveur",
      cooperative: "",
    });
    setEditingId(null);
    setIsModalOpen(false);
  };

  // Badge rôle avec icône Font Awesome
  const getRoleBadge = (role) => {
    const config = {
      admin: { bg: "bg-purple-100", text: "text-purple-700", icon: "fa-crown" },
      cooperative: { bg: "bg-blue-100", text: "text-blue-700", icon: "fa-building" },
      eleveur: { bg: "bg-green-100", text: "text-green-700", icon: "fa-tractor" },
    };
    const { bg, text, icon } = config[role] || { bg: "bg-gray-100", text: "text-gray-700", icon: "fa-user" };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${bg} ${text} inline-flex items-center gap-1`}>
        <i className={`fas ${icon}`}></i> {role}
      </span>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <i className="fas fa-users text-indigo-500"></i> Gestion des utilisateurs
          </h1>
          <p className="text-gray-500 mt-1">Ajoutez, modifiez ou supprimez des comptes</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg shadow-md transition flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Nouvel utilisateur
        </button>
      </div>

      {/* Tableau des utilisateurs */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Coopérative
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                    <i className="fas fa-user-circle text-gray-400 mr-2"></i>
                    {user.username}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    <i className="fas fa-envelope text-gray-400 mr-2"></i>
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    {user.cooperative?.nom || "-"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right space-x-3">
                    <button
                      onClick={() => handleEdit(user)}
                      className="text-indigo-600 hover:text-indigo-800 transition"
                      title="Modifier"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="text-red-600 hover:text-red-800 transition"
                      title="Supprimer"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {users.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <i className="fas fa-info-circle text-3xl mb-2"></i>
            <p>Aucun utilisateur trouvé.</p>
          </div>
        )}
      </div>

      {/* Modal de formulaire (Créer / Modifier) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <i className={`fas ${editingId ? "fa-edit" : "fa-user-plus"} text-indigo-500`}></i>
              {editingId ? "Modifier" : "Créer"} un utilisateur
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  <i className="fas fa-user mr-1 text-gray-400"></i> Nom d'utilisateur
                </label>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  <i className="fas fa-envelope mr-1 text-gray-400"></i> Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  <i className="fas fa-lock mr-1 text-gray-400"></i> Mot de passe
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  required={!editingId}
                />
                {editingId && (
                  <p className="text-xs text-gray-500 mt-1">
                    <i className="fas fa-info-circle"></i> Laissez vide pour conserver l'ancien mot de passe
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  <i className="fas fa-tag mr-1 text-gray-400"></i> Rôle
                </label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                >
                  <option value="eleveur">👨‍🌾 Éleveur</option>
                  <option value="cooperative">🏢 Coopérative</option>
                  <option value="admin">👑 Administrateur</option>
                </select>
              </div>
              {form.role === "eleveur" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    <i className="fas fa-handshake mr-1 text-gray-400"></i> Coopérative
                  </label>
                  <select
                    value={form.cooperative}
                    onChange={(e) => setForm({ ...form, cooperative: e.target.value })}
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  >
                    <option value="">-- Sélectionner --</option>
                    {cooperatives.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nom}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-pulse"></i> Enregistrement...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-save"></i> {editingId ? "Modifier" : "Créer"}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <i className="fas fa-times"></i> Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}