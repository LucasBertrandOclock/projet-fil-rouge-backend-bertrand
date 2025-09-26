import { Request, Response } from "express";
import { AnswerOptions } from "../models/answer_options.model";

export const createAnswerOption = async (req: Request, res: Response) => {
  try {
    const answerOption = await AnswerOptions.create(req.body);
    res.status(201).json(answerOption);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la création",
      error: error.message,
    });
  }
};

export const getAnswerOptions = async (_req: Request, res: Response) => {
  try {
    const answerOptions = await AnswerOptions.findAll();
    res.json(answerOptions);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const getAnswerOptionById = async (req: Request, res: Response) => {
  try {
    const answerOption = await AnswerOptions.findByPk(req.params.id);
    if (!answerOption)
      return res.status(404).json({ message: "Option de réponse non trouvée" });
    res.json(answerOption);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const updateAnswerOption = async (req: Request, res: Response) => {
  try {
    const [updated] = await AnswerOptions.update(req.body, {
      where: { id_answer_options: req.params.id },
    });
    if (updated) {
      const updatedAnswerOption = await AnswerOptions.findByPk(req.params.id);
      return res.json(updatedAnswerOption);
    }
    res.status(404).json({ message: "Option de réponse non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la mise à jour",
      error: error.message,
    });
  }
};

export const deleteAnswerOption = async (req: Request, res: Response) => {
  try {
    const deleted = await AnswerOptions.destroy({
      where: { id_answer_options: req.params.id },
    });
    if (deleted)
      return res.json({ message: "Option de réponse supprimée" });
    res.status(404).json({ message: "Option de réponse non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la suppression",
      error: error.message,
    });
  }
};