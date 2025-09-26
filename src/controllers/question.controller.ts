import { Request, Response } from "express";
import { Questions } from "../models/questions.model";

export const createQuestion = async (req: Request, res: Response) => {
  try {
    const question = await Questions.create(req.body);
    res.status(201).json(question);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la création",
      error: error.message,
    });
  }
};

export const getQuestions = async (_req: Request, res: Response) => {
  try {
    const questions = await Questions.findAll();
    res.json(questions);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const getQuestionById = async (req: Request, res: Response) => {
  try {
    const question = await Questions.findByPk(req.params.id);
    if (!question)
      return res.status(404).json({ message: "Question non trouvée" });
    res.json(question);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const updateQuestion = async (req: Request, res: Response) => {
  try {
    const [updated] = await Questions.update(req.body, {
      where: { id_question: req.params.id },
    });
    if (updated) {
      const updatedQuestion = await Questions.findByPk(req.params.id);
      return res.json(updatedQuestion);
    }
    res.status(404).json({ message: "Question non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la mise à jour",
      error: error.message,
    });
  }
};

export const deleteQuestion = async (req: Request, res: Response) => {
  try {
    const deleted = await Questions.destroy({
      where: { id_question: req.params.id },
    });
    if (deleted) return res.json({ message: "Question supprimée" });
    res.status(404).json({ message: "Question non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la suppression",
      error: error.message,
    });
  }
};