import { Request, Response, NextFunction } from 'express';
import ErrorHandler from '../middlewares/errorHandler.middleware';
import { AsyncController, SyncController } from '../types';

export const controllerWrapper = (controller: AsyncController) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    await controller(req, res, next);
  } catch (error) {
    ErrorHandler._500(error, req, res);
  }
};


export const rateLimiter = (windowMs: number, maxRequests: number) => {
  const requests = new Map<string, { count: number; resetTime: number }>();

  return (req: Request, res: Response, next: NextFunction) => {
    const clientIP = req.ip || req.connection.remoteAddress || 'unknown';
    const now = Date.now();

    const clientData = requests.get(clientIP);

    if (!clientData || now > clientData.resetTime) {
      requests.set(clientIP, {
        count: 1,
        resetTime: now + windowMs
      });
      return next();
    }

    if (clientData.count >= maxRequests) {
      return res.status(429).json({
        success: false,
        error: 'Too many requests, please try again later'
      });
    }

    clientData.count++;
    next();
  };
};

