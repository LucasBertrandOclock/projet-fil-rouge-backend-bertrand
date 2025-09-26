import cors from "cors";
import express from "express";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import routes from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import { fullSanitizer } from "./middlewares/sanitizer.middleware";

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(cors());
app.use(morgan("dev"));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100000,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: "Trop de requêtes, veuillez réessayer plus tard"
    }
  })
);
app.use(fullSanitizer);

app.get("/", (_req, res) => res.send("🏠 Bienvenue sur l'API Quiz"));
app.use("/api", routes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route non trouvée",
  });
});

app.use(errorHandler);

export default app;
