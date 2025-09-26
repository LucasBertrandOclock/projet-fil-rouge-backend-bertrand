export interface QuizData {
  id_quiz: number;
  title: string;
  description: string;
  type: QuizType;
  is_public: boolean;
  scheduled_from?: Date;
  scheduled_to?: Date;
  created_at: Date;
  updated_at?: Date;
  deleted_at?: Date;
  id_user: number;
}

export type QuizType = 'MCQ' | 'TrueFalse' | 'OpenQuestion' | 'Matching' | 'Ordering';

export interface QuestionData {
  id_question: number;
  content: string;
  type: QuestionType;
  level: QuestionLevel;
  points: number;
  created_at: Date;
  updated_at?: Date;
  id_quiz: number;
}

export type QuestionType = 'MCQ' | 'TrueFalse' | 'OpenQuestion' | 'Matching' | 'Ordering';
export type QuestionLevel = 'Easy' | 'Medium' | 'Hard';

export interface AnswerOptionData {
  id_answer_options: number;
  content: string;
  is_correct: boolean;
  position_?: number;
  media_url?: string;
  left_item?: string;
  right_item?: string;
  id_question: number;
}

export interface QuizShareData {
  id_quiz_hares: number;
  permission?: string;
  id_organization?: number;
  id_user?: number;
  id_quiz: number;
}

export type SharePermission = 'read' | 'write' | 'admin';

export interface CreateQuizRequest {
  title: string;
  description: string;
  type: QuizType;
  is_public: boolean;
  scheduled_from?: Date;
  scheduled_to?: Date;
}

export interface UpdateQuizRequest {
  title?: string;
  description?: string;
  type?: QuizType;
  is_public?: boolean;
  scheduled_from?: Date;
  scheduled_to?: Date;
}