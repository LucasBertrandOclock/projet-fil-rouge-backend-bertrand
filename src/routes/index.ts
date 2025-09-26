import { Router } from "express";
import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";
import quizRoutes from "./quiz.routes";
import organizationRoutes from "./organization.routes";
import groupRoutes from "./group.routes";
import questionRoutes from "./question.routes";
import answerOptionRoutes from "./answer_option.routes";
import gameSessionRoutes from "./game_session.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/quizzes", quizRoutes);
router.use("/organizations", organizationRoutes);
router.use("/groups", groupRoutes);
router.use("/questions", questionRoutes);
router.use("/answer-options", answerOptionRoutes);
router.use("/game-sessions", gameSessionRoutes);

export default router;
