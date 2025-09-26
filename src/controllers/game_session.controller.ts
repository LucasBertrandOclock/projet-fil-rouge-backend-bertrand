import { Request, Response } from "express";
import { GameSessions } from "../models/game_sessions.model";

export const createGameSession = async (req: Request, res: Response) => {
  try {
    const gameSession = await GameSessions.create(req.body);
    res.status(201).json(gameSession);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la création",
      error: error.message,
    });
  }
};

export const getGameSessions = async (_req: Request, res: Response) => {
  try {
    const gameSessions = await GameSessions.findAll();
    res.json(gameSessions);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const getGameSessionById = async (req: Request, res: Response) => {
  try {
    const gameSession = await GameSessions.findByPk(req.params.id);
    if (!gameSession)
      return res.status(404).json({ message: "Session de jeu non trouvée" });
    res.json(gameSession);
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la récupération",
      error: error.message,
    });
  }
};

export const updateGameSession = async (req: Request, res: Response) => {
  try {
    const [updated] = await GameSessions.update(req.body, {
      where: { id_game: req.params.id },
    });
    if (updated) {
      const updatedGameSession = await GameSessions.findByPk(req.params.id);
      return res.json(updatedGameSession);
    }
    res.status(404).json({ message: "Session de jeu non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la mise à jour",
      error: error.message,
    });
  }
};

export const deleteGameSession = async (req: Request, res: Response) => {
  try {
    const deleted = await GameSessions.destroy({
      where: { id_game: req.params.id },
    });
    if (deleted) return res.json({ message: "Session de jeu supprimée" });
    res.status(404).json({ message: "Session de jeu non trouvée" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la suppression",
      error: error.message,
    });
  }
};