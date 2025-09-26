import { Router } from "express";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user.controller";
import jwtMiddleware from "../middlewares/jwt.middleware";
import { validateBody, validateParams } from "../middlewares/validation.middleware";
import { createUserSchema, updateUserSchema, userIdParamSchema } from "../validations/user.validation";

const router = Router();

router.post("/", validateBody(createUserSchema), createUser);

router.get("/", jwtMiddleware, getUsers);
router.get("/:id", validateParams(userIdParamSchema), jwtMiddleware, getUserById);
router.put("/:id", validateParams(userIdParamSchema), validateBody(updateUserSchema), jwtMiddleware, updateUser);
router.delete("/:id", validateParams(userIdParamSchema), jwtMiddleware, deleteUser);

export default router;
