import "dotenv/config";
import app from "./app";
import sequelize from "./database";

const API_PORT = process.env.API_PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log("✅ Connection à la base de données fonctionnelle.");

    await sequelize.sync({ alter: true });
    console.log("✅ Models synchronisés.");

    app.listen(API_PORT, () => {
      console.log(`🚀 Le server tourne sur http://localhost:${API_PORT}`);
    });
  } catch (error) {
    console.error("❌ Erreur impossible de se connecter a la base de données: ", error);
    process.exit(1);
  }
}

start();
