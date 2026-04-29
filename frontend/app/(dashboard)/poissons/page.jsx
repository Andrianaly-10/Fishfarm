"use client";

import { useEffect, useState } from "react";
import { getPoissons, deletePoisson } from "@/services/poissonService";
import Link from "next/link";

export default function Poissons() {
  const [poissons, setPoissons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getPoissons();
      setPoissons(res.data);
    } catch (err) {
      console.error("Erreur lors du chargement des poissons", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, nom) => {
    if (window.confirm(`🐟 Supprimer le poisson "${nom}" ?`)) {
      try {
        await deletePoisson(id);
        fetchData();
      } catch (err) {
        console.error("Erreur suppression", err);
        alert("Erreur lors de la suppression");
      }
    }
  };

  // Icône selon le type de poisson
  const getTypeIcon = (type) => {
    const types = {
      tilapia: "🐟",
      carpe: "🎣",
      catfish: "🐠",
      truite: "🐡",
      bar: "🐟",
    };
    return types[type?.toLowerCase()] || "🐟";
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
            <i className="fas fa-fish text-indigo-500"></i> Gestion des poissons
          </h1>
          <p className="text-gray-500 mt-1">Liste des espèces élevées dans vos bassins</p>
        </div>
        <Link
          href="/poissons/create"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg shadow-md transition flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Ajouter un poisson
        </Link>
      </div>

      {/* Grille de cartes */}
      {poissons.length === 0 ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center text-blue-600">
          <i className="fas fa-info-circle text-3xl mb-2"></i>
          <p>Aucun poisson enregistré. Cliquez sur "Ajouter" pour commencer.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {poissons.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
            >
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-4xl mb-2">{getTypeIcon(p.type)}</div>
                    <h2 className="text-xl font-bold text-gray-800">{p.nom}</h2>
                    <p className="text-gray-500 text-sm mt-1">
                      <i className="fas fa-tag mr-1"></i> {p.type || "Type non défini"}
                    </p>
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 rounded-full px-3 py-1 text-sm font-semibold">
                    <i className="fas fa-weight-hanging mr-1"></i> {p.poids_moyen} kg
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <Link
                    href={`/poissons/edit/${p.id}`}
                    className="text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                  >
                    <i className="fas fa-edit"></i> Modifier
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id, p.nom)}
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