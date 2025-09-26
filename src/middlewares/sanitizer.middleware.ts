import { Request, Response, NextFunction } from 'express';
import sanitizeHtml from "sanitize-html";

export const bodySanitizer = (req: Request, res: Response, next: NextFunction) => {
  if (req.body && typeof req.body === 'object') {
    Object.keys(req.body).forEach((key) => {
      if (typeof req.body[key] === "string") {
        req.body[key] = sanitizeHtml(req.body[key], {
          allowedTags: [],
        });
      }
    });
  }
  next();
};

export const paramsSanitizer = (req: Request, res: Response, next: NextFunction) => {
  if (req.params && typeof req.params === 'object') {
    Object.keys(req.params).forEach((key) => {
      if (typeof req.params[key] === "string") {
        req.params[key] = sanitizeHtml(req.params[key], {
          allowedTags: [],
        });
      }
    });
  }
  next();
};

export const querySanitizer = (req: Request, res: Response, next: NextFunction) => {
  if (req.query && typeof req.query === 'object') {
    Object.keys(req.query).forEach((key) => {
      if (typeof req.query[key] === "string") {
        req.query[key] = sanitizeHtml(req.query[key] as string, {
          allowedTags: [],
        });
      }
    });
  }
  next();
};

export const fullSanitizer = (req: Request, res: Response, next: NextFunction) => {
  bodySanitizer(req, res, () => {
    paramsSanitizer(req, res, () => {
      querySanitizer(req, res, next);
    });
  });
};