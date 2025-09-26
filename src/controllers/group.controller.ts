import { Request, Response } from "express";
import { Groups } from "../models/groups.model";

export const createGroup = async (req: Request, res: Response) => {
  try {
    const group = await Groups.create(req.body);
    res.status(201).json(group);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la création",
      error: error.message,
    });
  }
};

export const getGroups = async (_req: Request, res: Response) => {
  try {
    const groups = await Groups.findAll();
    res.json(groups);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const getGroupById = async (req: Request, res: Response) => {
  try {
    const group = await Groups.findByPk(req.params.id);
    if (!group)
      return res.status(404).json({ message: "Groupe non trouvé" });
    res.json(group);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const updateGroup = async (req: Request, res: Response) => {
  try {
    const [updated] = await Groups.update(req.body, {
      where: { id_group: req.params.id },
    });
    if (updated) {
      const updatedGroup = await Groups.findByPk(req.params.id);
      return res.json(updatedGroup);
    }
    res.status(404).json({ message: "Groupe non trouvé" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la mise à jour",
      error: error.message,
    });
  }
};

export const deleteGroup = async (req: Request, res: Response) => {
  try {
    const deleted = await Groups.destroy({
      where: { id_group: req.params.id },
    });
    if (deleted) return res.json({ message: "Groupe supprimé" });
    res.status(404).json({ message: "Groupe non trouvé" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la suppression",
      error: error.message,
    });
  }
};