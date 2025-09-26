import "dotenv/config";
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import ErrorHandler from './errorHandler.middleware';
import { JwtPayload } from '../types';

const jwtMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  console.log("authHeader : ", authHeader);

  if (!authHeader) {
    console.log("Authorization header manquant");
    return res.status(401).json({ error: "Authorization header manquant" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    console.log("Token manquant");
    return res.status(401).json({ error: "Token manquant" });
  }
  console.log("token : ", token);

  try {
    const decodedToken = jwt.verify(token, process.env.SECRET_TOKEN_KEY!, {
      algorithms: ["HS256"],
    }) as JwtPayload;

    console.log("Token vérifié avec succès:", decodedToken);

    req.userId = decodedToken.userId;
    console.log("jwtMiddleware req.userId :", req.userId);
    req.userRole = decodedToken.role;
    console.log("jwtMiddleware req.userRole :", req.userRole);

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      console.log("Token expiré");
      return res.status(403).json({ error: "Token expiré" });
    } else if (error instanceof jwt.JsonWebTokenError) {
      console.log("Token invalide");
      return res.status(401).json({ error: "Token invalide" });
    } else {
      console.log("Erreur interne du serveur", error);
      ErrorHandler._500(error, req, res);
    }
  }
};

export const optionalAuth = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next();
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return next();
  }

  try {
    const decodedToken = jwt.verify(token, process.env.SECRET_TOKEN_KEY!, {
      algorithms: ["HS256"],
    }) as JwtPayload;

    req.userId = decodedToken.userId;
    req.userRole = decodedToken.role;
  } catch (error) {
  }

  next();
};

export const generateToken = (payload: { userId: number; role: string }) => {
  return jwt.sign(
    payload,
    process.env.SECRET_TOKEN_KEY!,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '24h',
      algorithm: 'HS256'
    } as jwt.SignOptions
  );
};

export const generateRefreshToken = (payload: { userId: number; role: string }) => {
  return jwt.sign(
    payload,
    process.env.JWT_REFRESH_SECRET!,
    {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
      algorithm: 'HS256'
    } as jwt.SignOptions
  );
};

export const verifyRefreshToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET!, {
      algorithms: ["HS256"]
    }) as JwtPayload;
  } catch (error) {
    return null;
  }
};

export default jwtMiddleware;