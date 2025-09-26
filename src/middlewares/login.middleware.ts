import { Request, Response, NextFunction } from 'express';
import ErrorHandler from './errorHandler.middleware';

function isLoggedIn(req: Request, res: Response, next: NextFunction) {
  if (req.userId && req.userRole) {
    next();
  } else {
    res.status(401).json({ message: "Vous devez vous connecter" });
  }
}

function isStudent(req: Request, res: Response, next: NextFunction) {
  if (req.userId && (req.userRole === "Student" || req.userRole === "Teacher" || req.userRole === "Admin")) {
    next();
  } else {
    ErrorHandler._404("Accès réservé aux étudiants et plus", req, res);
  }
}

function isTeacher(req: Request, res: Response, next: NextFunction) {
  if (req.userId && (req.userRole === "Teacher" || req.userRole === "Admin")) {
    next();
  } else {
    ErrorHandler._404("Accès réservé aux enseignants et administrateurs", req, res);
  }
}

function isAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.userId && req.userRole === "Admin") {
    next();
  } else {
    ErrorHandler._404("Accès réservé aux administrateurs", req, res);
  }
}

function isQuizOwner(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) {
    return res.status(401).json({ message: "Vous devez vous connecter" });
  }
  next();
}

function isGameManager(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) {
    return res.status(401).json({ message: "Vous devez vous connecter" });
  }
  next();
}

function isOrganizationMember(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) {
    return res.status(401).json({ message: "Vous devez vous connecter" });
  }
  next();
}

export {
  isLoggedIn,
  isStudent,
  isTeacher,
  isAdmin,
  isQuizOwner,
  isGameManager,
  isOrganizationMember
};