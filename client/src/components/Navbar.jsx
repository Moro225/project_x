import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/" className="font-semibold text-lg">Mon App</Link>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            {isAdmin ? (
              <Link to="/dashboard">Dashboard</Link>
            ) : (
              <Link to="/home">Accueil</Link>
            )}
            <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
