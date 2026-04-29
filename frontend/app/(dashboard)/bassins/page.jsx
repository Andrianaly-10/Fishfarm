"use client";

import { useEffect, useState } from "react";
import { getBassins, deleteBassin } from "@/services/bassinService";
import Link from "next/link";

export default function Bassins() {
  const [bassins, setBassins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getBassins();
      setBassins(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, nom) => {
    if (window.confirm(`💧 Supprimer le bassin "${nom}" ?`)) {
      await deleteBassin(id);
      fetchData();
    }
  };

  // Icône selon le type d'eau
  const getEauIcon = (type) => {
    switch (type?.toLowerCase()) {
      case "douce": return "💧";
      case "saumâtre": return "🌊";
      case "salée": return "🧂";
      default: return "💦";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <i className="fas fa-spinner fa-pulse text-4xl text-indigo-500"></i>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <i className="fas fa-water text-indigo-500"></i> Gestion des bassins
          </h1>
          <p className="text-gray-500 mt-1">Liste de tous vos bassins d'élevage</p>
        </div>
        <Link
          href="/bassins/create"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg shadow-md transition flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Ajouter un bassin
        </Link>
      </div>

      {/* Grille de cartes */}
      {bassins.length === 0 ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center text-blue-600">
          <i className="fas fa-info-circle text-3xl mb-2"></i>
          <p>Aucun bassin enregistré. Cliquez sur "Ajouter" pour commencer.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bassins.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
            >
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-3xl mb-2">{getEauIcon(b.type_eau)}</div>
                    <h2 className="text-xl font-bold text-gray-800">{b.nom}</h2>
                    <p className="text-gray-500 text-sm mt-1">
                      <i className="fas fa-map-marker-alt mr-1"></i> {b.localisation || "Non spécifiée"}
                    </p>
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 rounded-full px-3 py-1 text-sm font-semibold">
                    <i className="fas fa-tachometer-alt mr-1"></i> {b.capacite} m³
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                  <i className="fas fa-droplet"></i>
                  <span>Type d'eau : {b.type_eau || "Indéfini"}</span>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <Link
                    href={`/bassins/edit/${b.id}`}
                    className="text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                  >
                    <i className="fas fa-edit"></i> Modifier
                  </Link>
                  <button
                    onClick={() => handleDelete(b.id, b.nom)}
                    className="text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                  >
                    <i className="fas fa-trash-alt"></i> Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}