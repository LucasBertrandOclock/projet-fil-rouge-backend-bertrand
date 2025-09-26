import "dotenv/config";
import jwt from "jsonwebtoken";
import { TokenData } from '../types';

export const createToken = (data: TokenData): string => {
  return jwt.sign(data, process.env.SECRET_TOKEN_KEY!, {
    expiresIn: "1h",
    algorithm: 'HS256'
  });
};

export const createRefreshToken = (data: TokenData): string => {
  return jwt.sign(data, process.env.SECRET_REFRESHTOKEN_KEY!, {
    expiresIn: "1D",
    algorithm: 'HS256'
  });
};

export const verifyToken = (token: string): TokenData | null => {
  try {
    return jwt.verify(token, process.env.SECRET_TOKEN_KEY!, {
      algorithms: ["HS256"]
    }) as TokenData;
  } catch (error) {
    return null;
  }
};

export const verifyRefreshToken = (token: string): TokenData | null => {
  try {
    return jwt.verify(token, process.env.SECRET_REFRESHTOKEN_KEY!, {
      algorithms: ["HS256"]
    }) as TokenData;
  } catch (error) {
    return null;
  }
};

export const decodeToken = (token: string): any => {
  try {
    return jwt.decode(token);
  } catch (error) {
    return null;
  }
};

export const getTokenExpiry = (token: string): Date | null => {
  try {
    const decoded = jwt.decode(token) as any;
    if (decoded && decoded.exp) {
      return new Date(decoded.exp * 1000);
    }
    return null;
  } catch (error) {
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const expiry = getTokenExpiry(token);
  if (!expiry) return true;
  return new Date() > expiry;
};