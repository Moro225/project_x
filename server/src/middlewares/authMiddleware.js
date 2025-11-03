import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

/**
 * Middleware de protection des routes (authentification requise)
 */
export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.jwt; // On récupère le cookie JWT

    if (!token) {
      return res.status(401).json({ message: "Accès non autorisé. Token manquant." });
    }

    // Vérifie et décode le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Récupère l'utilisateur depuis la base
    const user = await User.findByPk(decoded.userId, {
      attributes: ["id", "firstName", "lastName", "email", "role"],
    });

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé." });
    }

    // Ajoute les infos de l'utilisateur à la requête
    req.userId = user.id;
    req.user = user;

    next();
  } catch (error) {
    console.error("Erreur middleware protect :", error.message);
    res.status(401).json({ message: "Token invalide ou expiré." });
  }
};

/**
 * Middleware de vérification du rôle admin
 */
export const admin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Utilisateur non authentifié." });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Accès refusé. Réservé aux administrateurs." });
  }

  next();
};
