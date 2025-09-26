import Joi from 'joi';

export const createUserSchema = Joi.object({
  first_name: Joi.string().min(2).max(50).required().messages({
    'string.min': 'Le prénom doit contenir au moins 2 caractères',
    'string.max': 'Le prénom ne peut pas dépasser 50 caractères',
    'any.required': 'Le prénom est obligatoire'
  }),

  last_name: Joi.string().min(2).max(50).required().messages({
    'string.min': 'Le nom doit contenir au moins 2 caractères',
    'string.max': 'Le nom ne peut pas dépasser 50 caractères',
    'any.required': 'Le nom est obligatoire'
  }),

  email: Joi.string().email().max(50).required().messages({
    'string.email': 'Format email invalide',
    'string.max': 'L\'email ne peut pas dépasser 50 caractères',
    'any.required': 'L\'email est obligatoire'
  }),

  password: Joi.string().min(8).max(128).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)')).required().messages({
    'string.min': 'Le mot de passe doit contenir au moins 8 caractères',
    'string.max': 'Le mot de passe ne peut pas dépasser 128 caractères',
    'string.pattern.base': 'Le mot de passe doit contenir au moins une majuscule, une minuscule et un chiffre',
    'any.required': 'Le mot de passe est obligatoire'
  }),

  avatar_url: Joi.string().uri().optional().messages({
    'string.uri': 'L\'URL de l\'avatar doit être valide'
  }),

  role: Joi.string().valid('Student', 'Teacher', 'Admin').required().messages({
    'any.only': 'Le rôle doit être Student, Teacher ou Admin',
    'any.required': 'Le rôle est obligatoire'
  })
});

export const updateUserSchema = Joi.object({
  first_name: Joi.string().min(2).max(50).optional(),
  last_name: Joi.string().min(2).max(50).optional(),
  email: Joi.string().email().max(50).optional(),
  password: Joi.string().min(8).max(128).pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)')).optional(),
  avatar_url: Joi.string().uri().allow('').optional(),
  role: Joi.string().valid('Student', 'Teacher', 'Admin').optional()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Format email invalide',
    'any.required': 'L\'email est obligatoire'
  }),

  password: Joi.string().required().messages({
    'any.required': 'Le mot de passe est obligatoire'
  })
});

export const userIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID doit être un nombre',
    'number.integer': 'L\'ID doit être un entier',
    'number.positive': 'L\'ID doit être positif',
    'any.required': 'L\'ID est obligatoire'
  })
});