import { Request, Response, NextFunction } from 'express';

export interface AsyncController {
  (req: Request, res: Response, next: NextFunction): Promise<void>;
}

export interface SyncController {
  (req: Request, res: Response, next: NextFunction): void;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  count?: number;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'ASC' | 'DESC';
}

export interface ValidationOptions {
  abortEarly?: boolean;
  allowUnknown?: boolean;
  stripUnknown?: boolean;
}

export type ValidationTarget = 'body' | 'params' | 'query' | 'headers';

export interface ValidationRule {
  schema: any;
  target: ValidationTarget;
  options?: ValidationOptions;
}