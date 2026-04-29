"use client";

import { useEffect, useState } from "react";
import { updateMortalite, getMortalites } from "@/services/mortaliteService";
import { getBassins } from "@/services/bassinService";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditMortalite() {
  const { id } = useParams();
  const router = useRouter();

  const [bassins, setBassins] = useState([]);
  const [bassin, setBassin] = useState("");
  const [nombre, setNombre] = useState("");
  const [cause, setCause] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resM, resB] = await Promise.all([getMortalites(), getBassins()]);
      setBassins(resB.data);
      const mortalite = resM.data.find((x) => x.id == id);
      if (mortalite) {
        setBassin(mortalite.bassin);
        setNombre(mortalite.nombre_morts);
        setCause(mortalite.cause);
        setDate(mortalite.date);
      } else {
        setError("Enregistrement non trouvé");
      }
    } catch (err) {
      setError("Erreur de chargement");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    if (!bassin || !nombre || !cause || !date) {
      setError("Tous les champs sont obligatoires");
      setSaving(false);
      return;
    }

    try {
      await updateMortalite(id, {
        bassin,
        nombre_morts: parseInt(nombre),
        cause,
        date,
      });
      router.push("/mortalites");
    } catch (err) {
      setError("Erreur lors de la modification");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <i className="fas fa-spinner fa-pulse text-4xl text-indigo-500"></i>
      </div>
    );
  }

  if (error === "Enregistrement non trouvé") {
    return (
      <div className="p-6 text-center text-red-500">
        <i className="fas fa-exclamation-triangle text-3xl mb-2"></i>
        <p>{error}</p>
        <Link href="/mortalites" className="text-indigo-600 mt-2 inline-block">
          Retour à la liste
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/mortalites" className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 mb-4">
          <i className="fas fa-arrow-left"></i> Retour à la liste
        </Link>
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fas fa-edit text-indigo-500"></i> Modifier l'enregistrement
        </h1>
        <p className="text-gray-500 mt-1">Mettez à jour les informations</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        {error && (
          <div className="mb-4 bg-red-50 border-l-4 border-red-500 text-red-700 p-3 rounded-md flex items-center gap-2">
            <i className="fas fa-exclamation-triangle"></i> {error}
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
              <i className="fas fa-sort-numeric-up mr-1 text-gray-400"></i> Nombre de morts <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="1"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <i className="fas fa-comment-medical mr-1 text-gray-400"></i> Cause <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={cause}
              onChange={(e) => setCause(e.target.value)}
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
              disabled={saving}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <i className="fas fa-spinner fa-pulse"></i> Enregistrement...
                </>
              ) : (
                <>
                  <i className="fas fa-save"></i> Enregistrer
                </>
              )}
            </button>
            <Link
              href="/mortalites"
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