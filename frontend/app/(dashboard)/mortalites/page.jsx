"use client";

import { useEffect, useState } from "react";
import { getMortalites, deleteMortalite } from "@/services/mortaliteService";
import Link from "next/link";

export default function Mortalites() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getMortalites();
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, cause) => {
    if (window.confirm(`⚠️ Supprimer l'enregistrement de mortalité (${cause}) ?`)) {
      await deleteMortalite(id);
      fetchData();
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
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <i className="fas fa-skull-crossbones text-indigo-500"></i> Suivi des mortalités
          </h1>
          <p className="text-gray-500 mt-1">Enregistrements des pertes par bassin</p>
        </div>
        <Link
          href="/mortalites/create"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg shadow-md transition flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Ajouter une mortalité
        </Link>
      </div>

      {/* Cards grid */}
      {data.length === 0 ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center text-blue-600">
          <i className="fas fa-info-circle text-3xl mb-2"></i>
          <p>Aucun enregistrement de mortalité. Cliquez sur "Ajouter".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
            >
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-3xl mb-2">🐟💀</div>
                    <h2 className="text-xl font-bold text-gray-800">{m.bassin_nom}</h2>
                    <p className="text-gray-500 text-sm mt-1">
                      <i className="fas fa-exclamation-triangle mr-1"></i> Cause : {m.cause}
                    </p>
                  </div>
                  <div className="bg-red-100 text-red-700 rounded-full px-3 py-1 text-sm font-semibold">
                    <i className="fas fa-times-circle mr-1"></i> {m.nombre_morts}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                  <i className="fas fa-calendar-alt"></i>
                  <span>Date : {m.date || "Non spécifiée"}</span>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <Link
                    href={`/mortalites/edit/${m.id}`}
                    className="text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                  >
                    <i className="fas fa-edit"></i> Modifier
                  </Link>
                  <button
                    onClick={() => handleDelete(m.id, m.cause)}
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