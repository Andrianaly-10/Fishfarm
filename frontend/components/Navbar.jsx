"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import menuConfig from "./menuConfig";
import { getProfile } from "../services/authService";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState([]);
  const [role, setRole] = useState("");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    fetchRole();
  }, []);

  const fetchRole = async () => {
    try {
      const res = await getProfile();
      const userRole = res.data.role;
      setRole(userRole);
      setMenu(menuConfig(userRole));
    } catch (error) {
      console.error("Erreur récupération rôle", error);
      handleLogout();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    router.push("/login");
  };

  return (
    <>
      {/* Bouton menu mobile */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-indigo-600 text-white rounded-lg md:hidden shadow-lg"
      >
        <i className="fas fa-bars"></i>
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white w-64 z-40 transition-transform duration-300 ease-in-out shadow-2xl ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="p-5 border-b border-gray-700">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <i className="fas fa-fish text-indigo-400"></i>
            <span>SmartFish</span>
            <span className="text-xs font-normal text-gray-400">Pro</span>
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            <i className="fas fa-tag mr-1"></i>Rôle : <span className="font-medium text-indigo-300">{role || "..."}</span>
          </p>
        </div>

        <nav className="mt-6 px-3 flex-1">
          {menu.map((item, idx) => {
            const isActive = pathname === item.lien;
            // Si item.icone est fourni (émoji ou texte), on l'utilise directement, sinon on met une icône par défaut
            // Mais pour uniformiser, on peut convertir les émojis en FA ? Non, on garde ce que donne menuConfig.
            // Pour améliorer, on pourrait stocker des classes FA dans menuConfig, mais on va garder la même logique en affichant l'icône telle quelle.
            // Si on veut du FA, il faudrait modifier menuConfig. Ici on affiche simplement item.icone qui peut être un émoji ou du texte.
            const icone = item.icone || "📄";
            return (
              <Link
                key={idx}
                href={item.lien}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1.5 transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <span className="text-xl">{icone}</span>
                <span className="font-medium">{item.nom}</span>
                {isActive && <span className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg transition flex items-center justify-center gap-2 mb-3"
          >
            <i className="fas fa-sign-out-alt"></i> Déconnexion
          </button>
          <div className="text-xs text-gray-500 text-center">
            <i className="far fa-copyright mr-1"></i> SmartFish AI 2025
          </div>
        </div>
      </aside>

      {/* Overlay mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}