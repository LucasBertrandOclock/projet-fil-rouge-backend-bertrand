import { Router } from "express";
import {
  createOrganization,
  getOrganizations,
  getOrganizationById,
  updateOrganization,
  deleteOrganization,
} from "../controllers/organization.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createOrganization);
router.get("/", authMiddleware, getOrganizations);
router.get("/:id", authMiddleware, getOrganizationById);
router.put("/:id", authMiddleware, updateOrganization);
router.delete("/:id", authMiddleware, deleteOrganization);

export default router;