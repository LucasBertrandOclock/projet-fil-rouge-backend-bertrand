export * from './auth.types';

export * from './user.types';

export * from './quiz.types';

export * from './game.types';

export * from './organization.types';

export * from './controller.types';

declare global {
  namespace Express {
    interface Request {
      userId?: number;
      userRole?: string;
    }
  }
}