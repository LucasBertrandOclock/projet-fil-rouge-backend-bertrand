import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import jwtMiddleware from '../../src/middlewares/jwt.middleware';
import ErrorHandler from '../../src/middlewares/errorHandler.middleware';

jest.mock('../../src/middlewares/errorHandler.middleware');
const mockErrorHandler = ErrorHandler as jest.Mocked<typeof ErrorHandler>;

describe('JWT Middleware', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = {
      headers: {}
    };
    res = {};
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('Valid Token', () => {
    it('should authenticate user with valid token', () => {
      const mockPayload = { userId: 1, role: 'Student' };
      const validToken = jwt.sign(mockPayload, process.env.SECRET_TOKEN_KEY!, { algorithm: 'HS256' });

      req.headers = {
        authorization: `Bearer ${validToken}`
      };

      jwtMiddleware(req as Request, res as Response, next);

      expect(req.userId).toBe(1);
      expect(req.userRole).toBe('Student');
      expect(next).toHaveBeenCalled();
    });
  });

  describe('Missing Authorization Header', () => {
    it('should return 401 when no authorization header', () => {
      req.headers = {};

      const mockJson = jest.fn();
      const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
      res.status = mockStatus;

      jwtMiddleware(req as Request, res as Response, next);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({ error: "Authorization header manquant" });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('Missing Token', () => {
    it('should return 401 when authorization header has no token', () => {
      req.headers = {
        authorization: 'Bearer'
      };

      const mockJson = jest.fn();
      const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
      res.status = mockStatus;

      jwtMiddleware(req as Request, res as Response, next);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({ error: "Token manquant" });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('Invalid Token', () => {
    it('should return 401 for invalid token', () => {
      req.headers = {
        authorization: 'Bearer invalid-token'
      };

      const mockJson = jest.fn();
      const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
      res.status = mockStatus;

      jwtMiddleware(req as Request, res as Response, next);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({ error: "Token invalide" });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('Expired Token', () => {
    it('should return 403 for expired token', () => {
      const mockPayload = { userId: 1, role: 'Student' };
      const expiredToken = jwt.sign(mockPayload, process.env.SECRET_TOKEN_KEY!, {
        algorithm: 'HS256',
        expiresIn: '-1h'
      });

      req.headers = {
        authorization: `Bearer ${expiredToken}`
      };

      const mockJson = jest.fn();
      const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
      res.status = mockStatus;

      jwtMiddleware(req as Request, res as Response, next);

      expect(mockStatus).toHaveBeenCalledWith(403);
      expect(mockJson).toHaveBeenCalledWith({ error: "Token expiré" });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('Different Token Formats', () => {
    it('should handle token without Bearer prefix', () => {
      req.headers = {
        authorization: 'invalid-format-token'
      };

      const mockJson = jest.fn();
      const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
      res.status = mockStatus;

      jwtMiddleware(req as Request, res as Response, next);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({ error: "Token manquant" });
      expect(next).not.toHaveBeenCalled();
    });
  });
});