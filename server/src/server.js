import app from "./app.js";
import { sequelize } from "./config/db.js";

const PORT = process.env.PORT || 5000;

// Connexion DB et démarrage serveur
sequelize.authenticate()
  .then(() => {
    console.log("✅ Connexion à la base de données réussie");

    // Synchroniser les modèles avec la DB
    return sequelize.sync({ alter: true }); 
  })
  .then(() => {
    console.log("✅ Tables synchronisées");
    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur le port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Impossible de se connecter à la base de données :", err);
  });
