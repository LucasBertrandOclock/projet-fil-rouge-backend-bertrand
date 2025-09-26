import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { validateBody, validateParams, validateQuery } from '../../src/middlewares/validation.middleware';
import ErrorHandler from '../../src/middlewares/errorHandler.middleware';

jest.mock('../../src/middlewares/errorHandler.middleware');
const mockErrorHandler = ErrorHandler as jest.Mocked<typeof ErrorHandler>;

describe('Validation Middleware', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;
  let next: NextFunction;

  beforeEach(() => {
    req = {
      body: {},
      params: {},
      query: {}
    };
    res = {};
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe('validateBody', () => {
    const testSchema = Joi.object({
      name: Joi.string().min(2).required(),
      age: Joi.number().integer().min(0).required()
    });

    it('should pass validation with valid data', () => {
      req.body = {
        name: 'John Doe',
        age: 25
      };

      const middleware = validateBody(testSchema);
      middleware(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._400).not.toHaveBeenCalled();
    });

    it('should fail validation with invalid data', () => {
      req.body = {
        name: 'J',
        age: -5
      };

      const middleware = validateBody(testSchema);
      middleware(req as Request, res as Response, next);

      expect(mockErrorHandler._400).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });

    it('should fail validation with missing required fields', () => {
      req.body = {
        name: 'John Doe'
      };

      const middleware = validateBody(testSchema);
      middleware(req as Request, res as Response, next);

      expect(mockErrorHandler._400).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });

    it('should strip unknown fields when stripUnknown is true', () => {
      req.body = {
        name: 'John Doe',
        age: 25,
        extraField: 'should be removed'
      };

      const middleware = validateBody(testSchema, { stripUnknown: true });
      middleware(req as Request, res as Response, next);

      expect(req.body).toEqual({
        name: 'John Doe',
        age: 25
      });
      expect(req.body.extraField).toBeUndefined();
      expect(next).toHaveBeenCalled();
    });
  });

  describe('validateParams', () => {
    const paramSchema = Joi.object({
      id: Joi.number().integer().positive().required()
    });

    it('should validate URL parameters correctly', () => {
      req.params = { id: '123' };

      const middleware = validateParams(paramSchema);
      middleware(req as Request, res as Response, next);

      expect(req.params.id).toBe(123);
      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._400).not.toHaveBeenCalled();
    });

    it('should fail validation with invalid parameter', () => {
      req.params = { id: 'invalid' };

      const middleware = validateParams(paramSchema);
      middleware(req as Request, res as Response, next);

      expect(mockErrorHandler._400).toHaveBeenCalled();
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('validateQuery', () => {
    const querySchema = Joi.object({
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(10)
    });

    it('should validate query parameters with defaults', () => {
      req.query = {};

      const middleware = validateQuery(querySchema);
      middleware(req as Request, res as Response, next);

      expect(req.query.page).toBe(1);
      expect(req.query.limit).toBe(10);
      expect(next).toHaveBeenCalled();
    });

    it('should validate query parameters with provided values', () => {
      req.query = { page: '2', limit: '20' };

      const middleware = validateQuery(querySchema);
      middleware(req as Request, res as Response, next);

      expect(req.query.page).toBe(2);
      expect(req.query.limit).toBe(20);
      expect(next).toHaveBeenCalled();
    });
  });

  describe('Complex Validation Scenarios', () => {
    it('should handle nested object validation', () => {
      const nestedSchema = Joi.object({
        user: Joi.object({
          name: Joi.string().required(),
          contacts: Joi.object({
            email: Joi.string().email().required()
          }).required()
        }).required()
      });

      req.body = {
        user: {
          name: 'John',
          contacts: {
            email: 'john@test.com'
          }
        }
      };

      const middleware = validateBody(nestedSchema);
      middleware(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._400).not.toHaveBeenCalled();
    });

    it('should handle array validation', () => {
      const arraySchema = Joi.object({
        items: Joi.array().items(
          Joi.object({
            id: Joi.number().required(),
            name: Joi.string().required()
          })
        ).min(1).required()
      });

      req.body = {
        items: [
          { id: 1, name: 'Item 1' },
          { id: 2, name: 'Item 2' }
        ]
      };

      const middleware = validateBody(arraySchema);
      middleware(req as Request, res as Response, next);

      expect(next).toHaveBeenCalled();
      expect(mockErrorHandler._400).not.toHaveBeenCalled();
    });
  });
});