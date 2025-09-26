import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_CONFIG } from "../config/jwt.config";

export interface AuthRequest extends Request {
  user?: {
    id_user: number;
    email: string;
    role: string;
  };
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Token manquant ou invalide",
      });
    }

    const token = authHeader.substring(7);

    const decoded = jwt.verify(token, JWT_CONFIG.accessTokenSecret) as {
      id_user: number;
      email: string;
      role: string;
    };

    req.user = decoded;
    next();
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expiré",
      });
    }

    return res.status(401).json({
      message: "Token invalide",
    });
  }
};