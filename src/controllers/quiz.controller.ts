import { Request, Response } from "express";
import { Quiz } from "../models/quiz.model";

export const getAllQuizzes = async (req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.findAll();
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const quiz = await Quiz.findByPk(req.params.id);
    if (!quiz) return res.status(404).json({ error: "Quiz non trouvé" });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const createQuiz = async (req: Request, res: Response) => {
  try {
    const quiz = await Quiz.create(req.body);
    res.status(201).json(quiz);
  } catch (error: any) {
    res.status(500).json({ error: "Erreur serveur", message: error.message });
  }
};

export const updateQuiz = async (req: Request, res: Response) => {
  try {
    const quiz = await Quiz.findByPk(req.params.id);
    if (!quiz) return res.status(404).json({ error: "Quiz non trouvé" });

    await quiz.update(req.body);
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    const quiz = await Quiz.findByPk(req.params.id);
    if (!quiz) return res.status(404).json({ error: "Quiz non trouvé" });

    await quiz.destroy();
    res.json({ message: "Quiz supprimé" });
  } catch (error) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};
