import { Request, Response } from 'express';

export class ErrorHandler {
  static _400(message: string, req: Request, res: Response) {
    console.error(`❌ 400 Error: ${message}`);
    res.status(400).json({
      success: false,
      error: message
    });
  }

  static _401(message: string, req: Request, res: Response) {
    console.error(`❌ 401 Error: ${message}`);
    res.status(401).json({
      success: false,
      error: message
    });
  }

  static _403(message: string, req: Request, res: Response) {
    console.error(`❌ 403 Error: ${message}`);
    res.status(403).json({
      success: false,
      error: message
    });
  }

  static _404(message: string, req: Request, res: Response) {
    console.error(`❌ 404 Error: ${message}`);
    res.status(404).json({
      success: false,
      error: message
    });
  }

  static _500(error: any, req: Request, res: Response) {
    console.error(`❌ 500 Error:`, error);

    let message = 'Erreur serveur interne';
    let statusCode = 500;

    if (error.name === 'SequelizeValidationError') {
      message = error.errors.map((err: any) => err.message).join(', ');
      statusCode = 400;
    } else if (error.name === 'SequelizeUniqueConstraintError') {
      message = 'Cette valeur existe déjà';
      statusCode = 409;
    } else if (error.name === 'JsonWebTokenError') {
      message = 'Token invalide';
      statusCode = 401;
    } else if (error.name === 'TokenExpiredError') {
      message = 'Token expiré';
      statusCode = 401;
    } else if (error.message) {
      message = error.message;
    }

    res.status(statusCode).json({
      success: false,
      error: message,
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
}

export default ErrorHandler;