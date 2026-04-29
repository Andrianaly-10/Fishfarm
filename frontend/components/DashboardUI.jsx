"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export function Card({ title, value }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 20 }}>
      <h4>{title}</h4>
      <h2>{value || 0}</h2>
    </div>
  );
}

export function Cards({ stats }) {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <Card title="Revenu" value={stats.revenu} />
      <Card title="Pertes" value={stats.pertes} />
      <Card title="Bassins" value={stats.bassins} />
      <Card title="Poissons" value={stats.poissons} />
      <Card title="Utilisateurs" value={stats.users} />
    </div>
  );
}

export function Charts({ dataVente, dataMort }) {
  return (
    <>
      <h3>📈 Revenu</h3>
      <LineChart width={600} height={300} data={dataVente}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line dataKey="total" />
      </LineChart>

      <h3>📉 Mortalité</h3>
      <BarChart width={600} height={300} data={dataMort}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="morts" />
      </BarChart>
    </>
  );
}