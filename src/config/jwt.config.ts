export const JWT_CONFIG = {
  accessTokenSecret: process.env.JWT_SECRET || "default-secret-change-in-production",
  accessTokenExpiresIn: process.env.JWT_EXPIRES_IN || "15m",
  refreshTokenSecret: process.env.JWT_REFRESH_SECRET || "default-refresh-secret-change-in-production",
  refreshTokenExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
};