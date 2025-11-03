import express from "express";
import {
  register,
  login,
  getMe,
  updateProfile,
  logout,
} from "../controllers/authController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Auth routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Routes protégées
router.get("/me", protect, getMe);
router.put("/update", protect, updateProfile);

// Exemple de route réservée aux admins
router.get("/admin/dashboard", protect, admin, (req, res) => {
  res.json({ message: "Bienvenue sur le tableau de bord admin !" });
});

export default router;
