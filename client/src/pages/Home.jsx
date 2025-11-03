import React from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const Home = () => {
    const { user, logout } = useAuth();
  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-3xl font-semibold mb-4">Accueil utilisateur</h1>
        <p>Bienvenue dans l'application {user?.firstName}</p>
        <button
            onClick={logout}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
          >
            Se déconnecter
        </button>
      </div>
    </>
  );
};

export default Home;
