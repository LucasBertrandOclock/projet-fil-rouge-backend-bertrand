import { Router } from "express";
import {
  createGameSession,
  getGameSessions,
  getGameSessionById,
  updateGameSession,
  deleteGameSession,
} from "../controllers/game_session.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createGameSession);
router.get("/", authMiddleware, getGameSessions);
router.get("/:id", authMiddleware, getGameSessionById);
router.put("/:id", authMiddleware, updateGameSession);
router.delete("/:id", authMiddleware, deleteGameSession);

export default router;