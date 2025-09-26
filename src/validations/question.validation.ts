import Joi from 'joi';

export const createQuestionSchema = Joi.object({
  content: Joi.string().min(10).required().messages({
    'string.min': 'Le contenu de la question doit contenir au moins 10 caractères',
    'any.required': 'Le contenu est obligatoire'
  }),

  type: Joi.string().valid('MCQ', 'TrueFalse', 'OpenQuestion', 'Matching', 'Ordering').required().messages({
    'any.only': 'Le type doit être MCQ, TrueFalse, OpenQuestion, Matching ou Ordering',
    'any.required': 'Le type est obligatoire'
  }),

  level: Joi.string().valid('Easy', 'Medium', 'Hard').required().messages({
    'any.only': 'Le niveau doit être Easy, Medium ou Hard',
    'any.required': 'Le niveau est obligatoire'
  }),

  points: Joi.number().integer().min(1).max(100).required().messages({
    'number.base': 'Les points doivent être un nombre',
    'number.integer': 'Les points doivent être un entier',
    'number.min': 'Les points doivent être d\'au moins 1',
    'number.max': 'Les points ne peuvent pas dépasser 100',
    'any.required': 'Les points sont obligatoires'
  }),

  id_quiz: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID du quiz doit être un nombre',
    'number.integer': 'L\'ID du quiz doit être un entier',
    'number.positive': 'L\'ID du quiz doit être positif',
    'any.required': 'L\'ID du quiz est obligatoire'
  })
});

export const updateQuestionSchema = Joi.object({
  content: Joi.string().min(10).optional(),
  type: Joi.string().valid('MCQ', 'TrueFalse', 'OpenQuestion', 'Matching', 'Ordering').optional(),
  level: Joi.string().valid('Easy', 'Medium', 'Hard').optional(),
  points: Joi.number().integer().min(1).max(100).optional()
});

export const answerOptionSchema = Joi.object({
  content: Joi.string().min(1).required().messages({
    'string.min': 'Le contenu de la réponse ne peut pas être vide',
    'any.required': 'Le contenu est obligatoire'
  }),

  is_correct: Joi.boolean().required().messages({
    'any.required': 'L\'indication de bonne réponse est obligatoire'
  }),

  position_: Joi.number().integer().min(1).optional().messages({
    'number.base': 'La position doit être un nombre',
    'number.integer': 'La position doit être un entier',
    'number.min': 'La position doit être d\'au moins 1'
  }),

  media_url: Joi.string().uri().optional().messages({
    'string.uri': 'L\'URL du média doit être valide'
  }),

  left_item: Joi.string().max(50).optional(),
  right_item: Joi.string().max(50).optional(),

  id_question: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID de la question doit être un nombre',
    'number.integer': 'L\'ID de la question doit être un entier',
    'number.positive': 'L\'ID de la question doit être positif',
    'any.required': 'L\'ID de la question est obligatoire'
  })
});

export const questionIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID doit être un nombre',
    'number.integer': 'L\'ID doit être un entier',
    'number.positive': 'L\'ID doit être positif',
    'any.required': 'L\'ID est obligatoire'
  })
});