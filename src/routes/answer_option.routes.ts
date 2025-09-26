import { Router } from "express";
import {
  createAnswerOption,
  getAnswerOptions,
  getAnswerOptionById,
  updateAnswerOption,
  deleteAnswerOption,
} from "../controllers/answer_option.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createAnswerOption);
router.get("/", authMiddleware, getAnswerOptions);
router.get("/:id", authMiddleware, getAnswerOptionById);
router.put("/:id", authMiddleware, updateAnswerOption);
router.delete("/:id", authMiddleware, deleteAnswerOption);

export default router;