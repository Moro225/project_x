import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const schema = yup.object({
  firstName: yup.string().required("Prénom requis"),
  lastName: yup.string().required("Nom requis"),
  email: yup.string().email("Email invalide").required("Email requis"),
  password: yup.string().min(6, "6 caractères minimum").required("Mot de passe requis"),
  phone: yup.string().required("Téléphone requis"),
});

const Register = () => {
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
      await api.post("/auth/register", data);
      toast.success("Compte créé avec succès !");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur d'inscription");
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md"
        >
          <h2 className="text-2xl font-semibold mb-4 text-center">Créer un compte</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label>Prénom</label>
              <input
                {...register("firstName")}
                className="border w-full p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{errors.firstName?.message}</p>
            </div>

            <div>
              <label>Nom</label>
              <input
                {...register("lastName")}
                className="border w-full p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{errors.lastName?.message}</p>
            </div>
          </div>

          <div className="mt-3">
            <label>Email</label>
            <input
              {...register("email")}
              className="border w-full p-2 rounded-md"
            />
            <p className="text-red-500 text-sm">{errors.email?.message}</p>
          </div>

          <div className="mt-3">
            <label>Téléphone</label>
            <input
              {...register("phone")}
              className="border w-full p-2 rounded-md"
            />
            <p className="text-red-500 text-sm">{errors.phone?.message}</p>
          </div>

          <div className="mt-3">
            <label>Mot de passe</label>
            <input
              type="password"
              {...register("password")}
              className="border w-full p-2 rounded-md"
            />
            <p className="text-red-500 text-sm">{errors.password?.message}</p>
          </div>

          <button
            type="submit"
            className="bg-gray-800 text-white w-full p-2 rounded-md mt-4 hover:bg-gray-700"
          >
            S’inscrire
          </button>
          <p className="pt-2">Vous avez déjà un compte ?  
            <span className="text-blue-700 ml-1">
              <Link to="/login">connectez-vous</Link>
            </span>
          </p>
        </form>
      </div>
    </>
  );
};

export default Register;
