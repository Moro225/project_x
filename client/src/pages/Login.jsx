import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../services/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

// --- Validation avec Yup ---
const schema = yup.object({
  email: yup.string().email("Email invalide").required("Email requis"),
  password: yup.string().required("Mot de passe requis"),
});

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await api.post("/auth/login", data);
      toast.success(`Bienvenue ${res.data.firstName} !`);
      if (res.data.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/home");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur de connexion");
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm"
        >
          <h2 className="text-2xl font-semibold mb-4 text-center">Connexion</h2>

          <div className="mb-3">
            <label className="block mb-1">Email</label>
            <input
              type="email"
              {...register("email")}
              className="border w-full p-2 rounded-md"
            />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>
          </div>

          <div className="mb-3">
            <label className="block mb-1">Mot de passe</label>
            <input
              type="password"
              {...register("password")}
              className="border w-full p-2 rounded-md"
            />
            <p className="text-red-500 text-sm">{errors.password?.message}</p>
          </div>

          <button
            type="submit"
            className="bg-gray-800 text-white w-full p-2 rounded-md hover:bg-gray-700"
          >
            Se connecter
          </button>
          <p className="pt-2">Vous n'avez pas de compte ?  
            <span className="text-blue-700 ml-1">
              <Link to="/register">Créer un compte</Link>
            </span>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
