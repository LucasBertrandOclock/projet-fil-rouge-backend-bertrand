import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import ErrorHandler from './errorHandler.middleware';
import { ValidationTarget, ValidationOptions } from '../types';

export const validate = (
  schema: Joi.ObjectSchema,
  target: ValidationTarget = 'body',
  options: ValidationOptions = {}
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const defaultOptions: ValidationOptions = {
      abortEarly: false,
      allowUnknown: false,
      stripUnknown: true,
      ...options
    };

    const dataToValidate = req[target];

    const { error, value } = schema.validate(dataToValidate, defaultOptions);

    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      return ErrorHandler._400(errorMessage, req, res);
    }

    req[target] = value;
    next();
  };
};

export const validateBody = (schema: Joi.ObjectSchema, options?: ValidationOptions) => {
  return validate(schema, 'body', options);
};

export const validateParams = (schema: Joi.ObjectSchema, options?: ValidationOptions) => {
  return validate(schema, 'params', options);
};

export const validateQuery = (schema: Joi.ObjectSchema, options?: ValidationOptions) => {
  return validate(schema, 'query', options);
};

export const validateHeaders = (schema: Joi.ObjectSchema, options?: ValidationOptions) => {
  return validate(schema, 'headers', options);
};

export const validateMultiple = (validations: Array<{
  schema: Joi.ObjectSchema;
  target: ValidationTarget;
  options?: ValidationOptions;
}>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    for (const validation of validations) {
      const { schema, target, options = {} } = validation;

      const defaultOptions: ValidationOptions = {
        abortEarly: false,
        allowUnknown: false,
        stripUnknown: true,
        ...options
      };

      const dataToValidate = req[target];
      const { error, value } = schema.validate(dataToValidate, defaultOptions);

      if (error) {
        const errorMessage = error.details.map(detail => detail.message).join(', ');
        return ErrorHandler._400(`Erreur de validation ${target}: ${errorMessage}`, req, res);
      }

      req[target] = value;
    }
    next();
  };
};

export const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  sort: Joi.string().optional(),
  order: Joi.string().valid('ASC', 'DESC').default('ASC')
});

export const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID doit être un nombre',
    'number.integer': 'L\'ID doit être un entier',
    'number.positive': 'L\'ID doit être positif',
    'any.required': 'L\'ID est obligatoire'
  })
});