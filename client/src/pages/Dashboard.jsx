import React from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-3xl font-semibold mb-4">
          Tableau de bord admin 👋 {user?.firstName}
        </h1>
        <p>Email : {user?.email}</p>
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

export default Dashboard;
