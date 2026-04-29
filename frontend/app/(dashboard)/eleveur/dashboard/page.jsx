"use client";

import { useEffect, useState } from "react";
import { getVentes } from "@/services/venteService";
import { getBassins } from "@/services/bassinService";
import { getMortalites } from "@/services/mortaliteService";

export default function EleveurDashboard() {
  const [stats, setStats] = useState({
    bassins: 0,
    revenu: 0,
    pertes: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ventesRes, bassinsRes, mortsRes] = await Promise.all([
        getVentes(),
        getBassins(),
        getMortalites(),
      ]);

      const ventes = ventesRes.data;
      const bassins = bassinsRes.data;
      const morts = mortsRes.data;

      const revenu = ventes.reduce(
        (total, v) => total + v.quantite * v.prix_unitaire,
        0
      );
      const pertes = morts.reduce((total, m) => total + m.nombre_morts, 0);

      setStats({
        bassins: bassins.length,
        revenu,
        pertes,
      });
    } catch (err) {
      console.error("Erreur chargement dashboard éleveur", err);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color, unit }) => (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">
            {loading ? (
              <i className="fas fa-spinner fa-pulse text-gray-400"></i>
            ) : (
              <>
                {typeof value === "number" ? value.toLocaleString() : value}
                {unit && <span className="text-sm font-normal text-gray-500 ml-1">{unit}</span>}
              </>
            )}
          </p>
        </div>
        <div className={`text-4xl ${color}`}>
          <i className={`fas ${icon}`}></i>
        </div>
      </div>
    </div>
  );

  if (loading && stats.bassins === 0 && stats.revenu === 0 && stats.pertes === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <i className="fas fa-spinner fa-pulse text-4xl text-indigo-500"></i>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fas fa-fish text-indigo-500"></i> Tableau de bord Éleveur
        </h1>
        <p className="text-gray-500 mt-1">Suivi personnalisé de votre production</p>
      </div>

      {/* Grille de cartes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Mes bassins"
          value={stats.bassins}
          icon="fa-water"
          color="text-blue-500"
        />
        <StatCard
          title="Revenu total"
          value={stats.revenu}
          icon="fa-coins"
          color="text-emerald-500"
          unit="Ar"
        />
        <StatCard
          title="Pertes (mortalité)"
          value={stats.pertes}
          icon="fa-skull-crossbones"
          color="text-red-500"
          unit="poissons"
        />
      </div>

      {/* Indicateurs supplémentaires */}
      <div className="bg-white rounded-xl shadow-md p-6 mt-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <i className="fas fa-chart-line text-indigo-500"></i> Indicateurs clés
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-gray-600">Productivité par bassin</span>
            <span className="font-bold text-gray-800">
              {stats.bassins ? (stats.revenu / stats.bassins).toFixed(0) : 0} Ar
            </span>
          </div>
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-gray-600">Perte moyenne par bassin</span>
            <span className="font-bold text-gray-800">
              {stats.bassins ? (stats.pertes / stats.bassins).toFixed(1) : 0}
            </span>
          </div>
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-gray-600">Rendement estimé</span>
            <span className="font-bold text-gray-800">
              {stats.bassins && stats.revenu > 0 ? "Positif 📈" : "Non évalué"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}