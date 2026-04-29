"use client";

import { useEffect, useState } from "react";
import { getStock, deleteStock } from "@/services/stockService";
import Link from "next/link";

export default function Stock() {
  const [stock, setStock] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getStock();
      setStock(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, poissonNom) => {
    if (window.confirm(`🗑️ Supprimer le stock de ${poissonNom} ?`)) {
      await deleteStock(id);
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
      {/* En-tête */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <i className="fas fa-boxes text-indigo-500"></i> Gestion des stocks
          </h1>
          <p className="text-gray-500 mt-1">Suivi des quantités de poissons par bassin</p>
        </div>
        <Link
          href="/stock/create"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg shadow-md transition flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Ajouter un stock
        </Link>
      </div>

      {/* Grille de cartes */}
      {stock.length === 0 ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center text-blue-600">
          <i className="fas fa-info-circle text-3xl mb-2"></i>
          <p>Aucun stock enregistré. Cliquez sur "Ajouter" pour commencer.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stock.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
            >
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-3xl mb-2">🐟</div>
                    <h2 className="text-xl font-bold text-gray-800">{s.poisson_nom}</h2>
                    <p className="text-gray-500 text-sm mt-1">
                      <i className="fas fa-water mr-1"></i> Bassin : {s.bassin_nom}
                    </p>
                  </div>
                  <div className="bg-emerald-100 text-emerald-700 rounded-full px-3 py-1 text-sm font-semibold">
                    <i className="fas fa-cubes mr-1"></i> {s.quantite}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                  <i className="fas fa-calendar-alt"></i>
                  <span>Entrée : {s.date_entree || "Non spécifiée"}</span>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <Link
                    href={`/stock/edit/${s.id}`}
                    className="text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                  >
                    <i className="fas fa-edit"></i> Modifier
                  </Link>
                  <button
                    onClick={() => handleDelete(s.id, s.poisson_nom)}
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