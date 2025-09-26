import sequelize from "../database";

async function migrate() {
  try {
    const env = process.env.NODE_ENV || "development";

    if (env === "production") {
      console.warn("⚠️  En production, utilisez { alter: true } au lieu de { force: true }");
      await sequelize.sync({ alter: true });
    } else {
      console.log("🚧 Création des tables (force: true)...");
      await sequelize.sync({ force: true });
    }

    const models = Object.keys(sequelize.models);
    console.log(`✅ Migration terminée ! ${models.length} tables créées :`);
    console.log(`   ${models.join(", ")}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Erreur de migration :", error);
    process.exit(1);
  } finally {
    await sequelize.close();
    console.log("🔒 Connexion fermée.");
  }
}

migrate();
