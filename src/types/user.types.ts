export interface UserData {
  id_user: number;
  first_name: string;
  last_name: string;
  email: string;
  password_hash: string;
  avatar_url?: string;
  role: UserRole;
  created_at: Date;
  updated_at?: Date;
  deleted_at?: Date;
}

export type UserRole = 'Student' | 'Teacher' | 'Admin';

export interface CreateUserRequest {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  avatar_url?: string;
  role: UserRole;
}

export interface UpdateUserRequest {
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  avatar_url?: string;
  role?: UserRole;
}

export interface UserResponse {
  id_user: number;
  first_name: string;
  last_name: string;
  email: string;
  avatar_url?: string;
  role: UserRole;
  created_at: Date;
  updated_at?: Date;
}

export interface UserProfile extends UserResponse {
  badges?: BadgeData[];
  organizations?: OrganizationData[];
  groups?: GroupData[];
  favoriteQuizzes?: QuizData[];
}

export interface UserStats {
  totalQuizzes: number;
  totalGamesPlayed: number;
  totalBadges: number;
  averageScore: number;
  favoriteQuizCount: number;
}

import { BadgeData } from './organization.types';
import { OrganizationData, GroupData } from './organization.types';
import { QuizData } from './quiz.types';