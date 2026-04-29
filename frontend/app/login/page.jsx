"use client";

import { useState } from "react";
import { login } from "../../services/authService";
import { useRouter } from "next/navigation";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErreur("");
    setChargement(true);

    try {
      const reponse = await login(username, password);
      if (reponse?.access) {
        localStorage.setItem("token", reponse.access);
      }
      router.push("/dashboard");
    } catch (err) {
      setErreur("Nom d'utilisateur ou mot de passe incorrect ❌");
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-indigo-600 flex items-center justify-center gap-2">
            <i className="fas fa-fish"></i> FishFarm
          </h1>
          <p className="text-gray-500 mt-2">
            Connectez-vous à votre espace
          </p>
        </div>

        {/* ERROR */}
        {erreur && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 rounded-md text-sm">
            {erreur}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* USERNAME */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom d'utilisateur
            </label>
            <div className="relative">
              <i className="fas fa-user absolute left-3 top-3 text-gray-400"></i>
              <input
                type="text"
                placeholder="ex: john_doe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg 
                bg-white text-gray-900 placeholder-gray-400
                focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <div className="relative">
              <i className="fas fa-lock absolute left-3 top-3 text-gray-400"></i>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg 
                bg-white text-gray-900 placeholder-gray-400
                focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                required
              />
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={chargement}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition shadow-md flex justify-center items-center gap-2"
          >
            {chargement ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Connexion...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt"></i>
                Se connecter
              </>
            )}
          </button>
        </form>

        <div className="text-center text-xs text-gray-400 pt-4">
          Démo - Authentification sécurisée
        </div>
      </div>
    </div>
  );
}