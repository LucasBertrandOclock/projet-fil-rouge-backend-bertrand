import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import routes from '../src/routes';
import { errorHandler } from '../src/middlewares/errorHandler';
import { fullSanitizer } from '../src/middlewares/sanitizer.middleware';

const testApp = express();

testApp.use(express.json({ limit: "10mb" }));
testApp.use(cors());

if (process.env.NODE_ENV !== 'test') {
  testApp.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 100000,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );
}

testApp.use(fullSanitizer);

testApp.get("/", (_req, res) => res.send("🏠 Test API"));
testApp.use("/api", routes);

testApp.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route non trouvée",
  });
});

testApp.use(errorHandler);

export default testApp;