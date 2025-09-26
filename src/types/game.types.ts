export interface GameSessionData {
  id_game: number;
  code: string;
  status: GameStatus;
  mode: GameMode;
  created_at: Date;
  started_at?: Date;
  ended_at?: Date;
  id_question: number;
  id_quiz: number;
  id_user_manager: number;
}

export type GameStatus = 'Waiting' | 'InProgress' | 'Finished' | 'Cancelled';
export type GameMode = 'Individual' | 'Team' | 'Live';

export interface PlayerTeamData {
  id_player_team: number;
  name: string;
  score: number;
  id_game: number;
}

export interface PlayerSessionData {
  id_player: number;
  joined_at: Date;
  id_player_team?: number;
  id_game: number;
  id_user: number;
}

export interface PlayerAnswerData {
  id_player_answer: string;
  custom_response?: string;
  is_correct?: number;
  time_spent?: number;
  points_earned?: number;
  id_player: number;
  id_question: number;
}

export interface CreateGameSessionRequest {
  code: string;
  mode: GameMode;
  id_quiz: number;
}

export interface UpdateGameSessionRequest {
  status?: GameStatus;
  id_question?: number;
}

export interface JoinGameRequest {
  code: string;
}

export interface CreatePlayerTeamRequest {
  name: string;
  id_game: number;
}

export interface PlayerAnswerRequest {
  custom_response?: string;
  time_spent?: number;
  id_question: number;
  answer_options?: number[];
}

export interface GameStats {
  totalPlayers: number;
  totalTeams: number;
  averageScore: number;
  duration?: number;
  completionRate: number;
}