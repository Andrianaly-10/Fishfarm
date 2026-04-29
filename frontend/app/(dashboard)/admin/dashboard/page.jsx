"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/services/adminService";
import { getBassins } from "@/services/bassinService";
import { getPoissons } from "@/services/poissonService";
import { getVentes } from "@/services/venteService";
import { getMortalites } from "@/services/mortaliteService";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [dataVente, setDataVente] = useState([]);
  const [dataMort, setDataMort] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, bassinsRes, poissonsRes, ventesRes, mortsRes] = await Promise.all([
        getUsers(), getBassins(), getPoissons(), getVentes(), getMortalites()
      ]);

      const users = usersRes.data;
      const bassins = bassinsRes.data;
      const poissons = poissonsRes.data;
      const ventes = ventesRes.data;
      const morts = mortsRes.data;

      const venteMap = {};
      ventes.forEach(v => {
        if (!venteMap[v.date]) venteMap[v.date] = 0;
        venteMap[v.date] += v.quantite * v.prix_unitaire;
      });

      const ventesAgg = Object.keys(venteMap).map(d => ({
        date: d,
        total: venteMap[d]
      }));

      const mortMap = {};
      morts.forEach(m => {
        if (!mortMap[m.date]) mortMap[m.date] = 0;
        mortMap[m.date] += m.nombre_morts;
      });

      const mortsAgg = Object.keys(mortMap).map(d => ({
        date: d,
        morts: mortMap[d]
      }));

      setDataVente(ventesAgg);
      setDataMort(mortsAgg);

      setStats({
        users: users.length,
        bassins: bassins.length,
        poissons: poissons.length,
        revenu: Object.values(venteMap).reduce((a, b) => a + b, 0),
        pertes: Object.values(mortMap).reduce((a, b) => a + b, 0),
      });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 CARD AVEC ICONES FONT AWESOME
  const Card = ({ title, value, icon, color }) => (
    <div className="bg-white rounded-xl shadow-md p-5 flex items-center justify-between border-l-4 border-l-indigo-500 hover:shadow-lg transition-all duration-200">
      <div>
        <p className="text-gray-500 text-sm uppercase tracking-wide">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value?.toLocaleString()}</p>
      </div>

      <i className={`fa-solid ${icon} text-3xl ${color}`}></i>
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fa-solid fa-chart-line text-indigo-500"></i>
          Tableau de bord admin
        </h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble de votre ferme</p>
      </div>

      {/* 🔥 CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <Card title="Utilisateurs" value={stats.users} icon="fa-users" color="text-blue-500" />
        <Card title="Bassins" value={stats.bassins} icon="fa-water" color="text-cyan-500" />
        <Card title="Poissons" value={stats.poissons} icon="fa-fish" color="text-green-500" />
        <Card title="Revenu total" value={`${stats.revenu?.toLocaleString()} €`} icon="fa-sack-dollar" color="text-yellow-500" />
        <Card title="Pertes" value={stats.pertes} icon="fa-triangle-exclamation" color="text-red-500" />
      </div>

      {/* 🔥 CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="bg-white p-5 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <i className="fa-solid fa-arrow-trend-up text-green-500"></i>
            Évolution du CA
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dataVente}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Line type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <i className="fa-solid fa-skull-crossbones text-red-500"></i>
            Mortalité
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dataMort}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="morts" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}