import sequelize from "../database";

async function migrate() {
  try {
    console.log("🚧 Création des tables (force: true)...");
    await sequelize.sync({ force: true });
    console.log("✅ Migration terminée !");
  } catch (error) {
    console.error("❌ Erreur de migration :", error);
  } finally {
    await sequelize.close();
    console.log("🔒 Connexion fermée.");
  }
}

migrate();
