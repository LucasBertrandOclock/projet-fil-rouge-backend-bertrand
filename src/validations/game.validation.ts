import Joi from 'joi';

export const createGameSessionSchema = Joi.object({
  code: Joi.string().length(6).alphanum().uppercase().required().messages({
    'string.length': 'Le code doit contenir exactement 6 caractères',
    'string.alphanum': 'Le code ne peut contenir que des lettres et des chiffres',
    'any.required': 'Le code est obligatoire'
  }),

  mode: Joi.string().valid('Individual', 'Team', 'Live').required().messages({
    'any.only': 'Le mode doit être Individual, Team ou Live',
    'any.required': 'Le mode est obligatoire'
  }),

  id_quiz: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID du quiz doit être un nombre',
    'number.integer': 'L\'ID du quiz doit être un entier',
    'number.positive': 'L\'ID du quiz doit être positif',
    'any.required': 'L\'ID du quiz est obligatoire'
  })
});

export const updateGameSessionSchema = Joi.object({
  status: Joi.string().valid('Waiting', 'InProgress', 'Finished', 'Cancelled').optional().messages({
    'any.only': 'Le statut doit être Waiting, InProgress, Finished ou Cancelled'
  }),

  id_question: Joi.number().integer().positive().optional().messages({
    'number.base': 'L\'ID de la question doit être un nombre',
    'number.integer': 'L\'ID de la question doit être un entier',
    'number.positive': 'L\'ID de la question doit être positif'
  })
});

export const joinGameSchema = Joi.object({
  code: Joi.string().length(6).alphanum().uppercase().required().messages({
    'string.length': 'Le code doit contenir exactement 6 caractères',
    'string.alphanum': 'Le code ne peut contenir que des lettres et des chiffres',
    'any.required': 'Le code est obligatoire'
  })
});

export const createPlayerTeamSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    'string.min': 'Le nom de l\'équipe doit contenir au moins 2 caractères',
    'string.max': 'Le nom de l\'équipe ne peut pas dépasser 50 caractères',
    'any.required': 'Le nom de l\'équipe est obligatoire'
  }),

  id_game: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID du jeu doit être un nombre',
    'number.integer': 'L\'ID du jeu doit être un entier',
    'number.positive': 'L\'ID du jeu doit être positif',
    'any.required': 'L\'ID du jeu est obligatoire'
  })
});

export const playerAnswerSchema = Joi.object({
  custom_response: Joi.string().max(500).optional(),

  time_spent: Joi.number().min(0).max(3600).optional().messages({
    'number.min': 'Le temps passé ne peut pas être négatif',
    'number.max': 'Le temps passé ne peut pas dépasser 1 heure'
  }),

  id_question: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID de la question doit être un nombre',
    'number.integer': 'L\'ID de la question doit être un entier',
    'number.positive': 'L\'ID de la question doit être positif',
    'any.required': 'L\'ID de la question est obligatoire'
  }),

  answer_options: Joi.array().items(
    Joi.number().integer().positive()
  ).min(1).optional().messages({
    'array.min': 'Au moins une réponse doit être sélectionnée'
  })
});

export const gameIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required().messages({
    'number.base': 'L\'ID doit être un nombre',
    'number.integer': 'L\'ID doit être un entier',
    'number.positive': 'L\'ID doit être positif',
    'any.required': 'L\'ID est obligatoire'
  })
});