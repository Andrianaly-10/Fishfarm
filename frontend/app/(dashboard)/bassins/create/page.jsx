"use client";

import { useState } from "react";
import { createBassin } from "@/services/bassinService";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateBassin() {
  const [nom, setNom] = useState("");
  const [capacite, setCapacite] = useState("");
  const [localisation, setLocalisation] = useState("");
  const [type_eau, setTypeEau] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    if (!nom || !capacite || !type_eau) {
      setMessage({ text: "Veuillez remplir tous les champs obligatoires", type: "error" });
      setLoading(false);
      return;
    }

    try {
      const data = {
        nom,
        capacite: parseInt(capacite),
        localisation,
        type_eau,
      };
      await createBassin(data);
      setMessage({ text: "✅ Bassin créé avec succès ! Redirection...", type: "success" });
      setTimeout(() => router.push("/bassins"), 1500);
    } catch (error) {
      console.error(error);
      setMessage({ text: "❌ Erreur lors de la création du bassin", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/bassins" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 mb-4">
          <i className="fas fa-arrow-left"></i> Retour à la liste
        </Link>
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fas fa-plus-circle text-indigo-500"></i> Ajouter un bassin
        </h1>
        <p className="text-gray-500 mt-1">Remplissez les informations ci-dessous</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        {message.text && (
          <div className={`mb-4 p-3 rounded-md flex items-center gap-2 ${
            message.type === "success" ? "bg-green-50 text-green-700 border-l-4 border-green-500" : "bg-red-50 text-red-700 border-l-4 border-red-500"
          }`}>
            <i className={`fas ${message.type === "success" ? "fa-check-circle" : "fa-exclamation-triangle"}`}></i>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-tag mr-1 text-gray-400"></i> Nom du bassin <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Ex: Bassin Nord, Étang principal..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-tachometer-alt mr-1 text-gray-400"></i> Capacité (m³) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="1"
              value={capacite}
              onChange={(e) => setCapacite(e.target.value)}
              placeholder="Ex: 5000"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-map-marker-alt mr-1 text-gray-400"></i> Localisation
            </label>
            <input
              type="text"
              value={localisation}
              onChange={(e) => setLocalisation(e.target.value)}
              placeholder="Ex: Zone A, Parcelle 5..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-droplet mr-1 text-gray-400"></i> Type d'eau <span className="text-red-500">*</span>
            </label>
            <select
              value={type_eau}
              onChange={(e) => setTypeEau(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            >
              <option value="">-- Sélectionner --</option>
              <option value="douce">💧 Douce</option>
              <option value="saumâtre">🌊 Saumâtre</option>
              <option value="salée">🧂 Salée</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-pulse"></i> Création...
                </>
              ) : (
                <>
                  <i className="fas fa-save"></i> Créer le bassin
                </>
              )}
            </button>
            <Link
              href="/bassins"
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2.5 rounded-lg transition text-center"
            >
              Annuler
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}