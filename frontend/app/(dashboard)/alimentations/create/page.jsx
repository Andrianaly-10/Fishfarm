"use client";

import { useEffect, useState } from "react";
import { createAlimentation } from "@/services/alimentationService";
import { getBassins } from "@/services/bassinService";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateAlimentation() {
  const [bassins, setBassins] = useState([]);
  const [bassin, setBassin] = useState("");
  const [type, setType] = useState("");
  const [quantite, setQuantite] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const router = useRouter();

  useEffect(() => {
    fetchBassins();
  }, []);

  const fetchBassins = async () => {
    try {
      const res = await getBassins();
      setBassins(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    if (!bassin || !type || !quantite || !date) {
      setMessage({ text: "Tous les champs sont obligatoires", type: "error" });
      setLoading(false);
      return;
    }

    try {
      await createAlimentation({
        bassin,
        type_nourriture: type,
        quantite: parseFloat(quantite),
        date,
      });
      setMessage({ text: "✅ Alimentation ajoutée avec succès ! Redirection...", type: "success" });
      setTimeout(() => router.push("/alimentations"), 1500);
    } catch (err) {
      console.error(err);
      setMessage({ text: "❌ Erreur lors de l'ajout", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/alimentations" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 mb-4">
          <i className="fas fa-arrow-left"></i> Retour à la liste
        </Link>
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fas fa-plus-circle text-indigo-500"></i> Ajouter une alimentation
        </h1>
        <p className="text-gray-500 mt-1">Enregistrez une distribution de nourriture</p>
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
              <i className="fas fa-water mr-1 text-gray-400"></i> Bassin <span className="text-red-500">*</span>
            </label>
            <select
              value={bassin}
              onChange={(e) => setBassin(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            >
              <option value="">-- Choisir un bassin --</option>
              {bassins.map((b) => (
                <option key={b.id} value={b.id}>{b.nom}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-utensils mr-1 text-gray-400"></i> Type de nourriture <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              placeholder="Ex: Granulés, Farine, Aliment naturel..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-weight-hanging mr-1 text-gray-400"></i> Quantité (kg) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              value={quantite}
              onChange={(e) => setQuantite(e.target.value)}
              placeholder="Ex: 25.5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-calendar-alt mr-1 text-gray-400"></i> Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            />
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
                  <i className="fas fa-save"></i> Ajouter
                </>
              )}
            </button>
            <Link
              href="/alimentations"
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