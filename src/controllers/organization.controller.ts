import { Request, Response } from "express";
import { Organizations } from "../models/organizations.model";

export const createOrganization = async (req: Request, res: Response) => {
  try {
    const organization = await Organizations.create(req.body);
    res.status(201).json(organization);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la création",
      error: error.message,
    });
  }
};

export const getOrganizations = async (_req: Request, res: Response) => {
  try {
    const organizations = await Organizations.findAll();
    res.json(organizations);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const getOrganizationById = async (req: Request, res: Response) => {
  try {
    const organization = await Organizations.findByPk(req.params.id);
    if (!organization)
      return res.status(404).json({ message: "Organisation non trouvée" });
    res.json(organization);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const updateOrganization = async (req: Request, res: Response) => {
  try {
    const [updated] = await Organizations.update(req.body, {
      where: { id_organization: req.params.id },
    });
    if (updated) {
      const updatedOrganization = await Organizations.findByPk(req.params.id);
      return res.json(updatedOrganization);
    }
    res.status(404).json({ message: "Organisation non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la mise à jour",
      error: error.message,
    });
  }
};

export const deleteOrganization = async (req: Request, res: Response) => {
  try {
    const deleted = await Organizations.destroy({
      where: { id_organization: req.params.id },
    });
    if (deleted) return res.json({ message: "Organisation supprimée" });
    res.status(404).json({ message: "Organisation non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la suppression",
      error: error.message,
    });
  }
};