import Joi from 'joi';

export const createQuizSchema = Joi.object({
  title: Joi.string().min(3).max(50).required().messages({
    'string.min': 'Le titre doit contenir au moins 3 caractères',
    'string.max': 'Le titre ne peut pas dépasser 50 caractères',
    'any.required': 'Le titre est obligatoire'
  }),

  description: Joi.string().min(10).required().messages({
    'string.min': 'La description doit contenir au moins 10 caractères',
    'any.required': 'La description est obligatoire'
  }),

  type: Joi.string().valid('MCQ', 'TrueFalse', 'OpenQuestion', 'Matching', 'Ordering').required().messages({
    'any.only': 'Le type doit être MCQ, TrueFalse, OpenQuestion, Matching ou Ordering',
    'any.required': 'Le type est obligatoire'
  }),

  is_public: Joi.boolean().required().messages({
    'any.required': 'La visibilité publique est obligatoire'
  }),

  scheduled_from: Joi.date().optional(),
  scheduled_to: Joi.date().greater(Joi.ref('scheduled_from')).optional().messages({
    'date.greater': 'La date de fin doit être postérieure à la date de début'
  })
});

export const updateQuizSchema = Joi.object({
  title: Joi.string().min(3).max(50).optional(),
  description: Joi.string().min(10).optional(),
  type: Joi.string().valid('MCQ', 'TrueFalse', 'OpenQuestion', 'Matching', 'Ordering').optional(),
  is_public: Joi.boolean().optional(),
  scheduled_from: Joi.date().optional(),
  scheduled_to: Joi.date().greater(Joi.ref('scheduled_from')).optional()
});

export const quizIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID doit être un nombre',
    'number.integer': 'L\'ID doit être un entier',
    'number.positive': 'L\'ID doit être positif',
    'any.required': 'L\'ID est obligatoire'
  })
});

export const quizShareSchema = Joi.object({
  id_organization: Joi.number().integer().positive().optional(),
  id_user: Joi.number().integer().positive().optional(),
  permission: Joi.string().valid('read', 'write', 'admin').required().messages({
    'any.only': 'La permission doit être read, write ou admin',
    'any.required': 'La permission est obligatoire'
  })
}).xor('id_organization', 'id_user').messages({
  'object.xor': 'Vous devez spécifier soit un utilisateur, soit une organisation'
});