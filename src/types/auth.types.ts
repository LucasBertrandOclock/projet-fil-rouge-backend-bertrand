export interface TokenData {
  userId: number;
  role: string;
  email?: string;
}

export interface JwtPayload {
  userId: number;
  role: string;
  iat?: number;
  exp?: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: UserData;
    token: string;
    refreshToken: string;
  };
}

export interface UserData {
  id_user: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  avatar_url?: string;
  created_at: Date;
  updated_at?: Date;
}

export type UserRole = 'Student' | 'Teacher' | 'Admin';

export interface RefreshTokenRequest {
  refreshToken: string;
}