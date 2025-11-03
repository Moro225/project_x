import React, { createContext, useState, useEffect, useContext } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

// Création du contexte
const AuthContext = createContext();

// Hook personnalisé pour utiliser le contexte facilement
export const useAuth = () => useContext(AuthContext);

// Provider du contexte
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       // Infos de l'utilisateur connecté
  const [loading, setLoading] = useState(true); // Indique si on charge les infos

  // Récupération automatique du profil au chargement
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // Connexion utilisateur
  const login = async (data) => {
    try {
      const res = await api.post("/auth/login", data);
      setUser(res.data);
      toast.success(`Bienvenue ${res.data.firstName} !`);
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur de connexion");
      throw error;
    }
  };

  // Création de compte
  const register = async (data) => {
    try {
      await api.post("/auth/register", data);
      toast.success("Compte créé avec succès !");
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur d'inscription");
      throw error;
    }
  };

  // Déconnexion utilisateur
  const logout = async () => {
    try {
      await api.post("/auth/logout");
      setUser(null);
      toast.info("Déconnexion réussie !");
    } catch (error) {
      toast.error("Erreur lors de la déconnexion");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAdmin: user?.role === "admin",
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
