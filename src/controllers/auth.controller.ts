import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Users } from "../models/users.model";
import { RefreshTokens } from "../models/refresh_tokens.model";
import { createToken, createRefreshToken } from "../utils/token.utils";

const generateTokens = (user: any) => {
  const tokenData = {
    userId: user.id_user,
    role: user.role,
    email: user.email
  };

  const accessToken = createToken(tokenData);
  const refreshToken = createRefreshToken(tokenData);

  return { accessToken, refreshToken };
};

export const register = async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, email, password, role } = req.body;

    const existingUser = await Users.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Cet email est déjà utilisé" });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const user = await Users.create({
      first_name,
      last_name,
      email,
      password_hash,
      role: role || "Student",
    } as any);

    const { accessToken, refreshToken } = generateTokens(user);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await RefreshTokens.create({
      token: refreshToken,
      id_user: user.id_user,
      expires_at: expiresAt,
      created_at: new Date(),
    } as any);

    const userResponse = user.toJSON() as any;
    delete userResponse.password_hash;

    res.status(201).json({
      message: "Utilisateur créé avec succès",
      accessToken,
      refreshToken,
      user: userResponse,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de l'inscription",
      error: error.message,
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email et mot de passe requis" });
    }

    const user = await Users.findOne({ where: { email } });
    if (!user) {
      return res
        .status(401)
        .json({ message: "Email ou mot de passe incorrect" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ message: "Email ou mot de passe incorrect" });
    }

    const { accessToken, refreshToken } = generateTokens(user);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await RefreshTokens.create({
      token: refreshToken,
      id_user: user.id_user,
      expires_at: expiresAt,
      created_at: new Date(),
    } as any);

    const userResponse = user.toJSON() as any;
    delete userResponse.password_hash;

    res.json({
      message: "Connexion réussie",
      accessToken,
      refreshToken,
      user: userResponse,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la connexion",
      error: error.message,
    });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token requis" });
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.SECRET_REFRESHTOKEN_KEY!
    ) as { userId: number };

    const storedToken = await RefreshTokens.findOne({
      where: { token: refreshToken, id_user: decoded.userId },
    });

    if (!storedToken) {
      return res.status(401).json({ message: "Refresh token invalide" });
    }

    if (storedToken.revoked_at) {
      return res.status(401).json({ message: "Refresh token révoqué" });
    }

    if (new Date() > storedToken.expires_at) {
      return res.status(401).json({ message: "Refresh token expiré" });
    }

    const user = await Users.findByPk(decoded.userId);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const tokenData = {
      userId: user.id_user,
      role: user.role,
      email: user.email
    };
    const newAccessToken = createToken(tokenData);

    res.json({
      message: "Access token renouvelé",
      accessToken: newAccessToken,
    });
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Refresh token expiré" });
    }
    res.status(401).json({ message: "Refresh token invalide" });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token requis" });
    }

    const storedToken = await RefreshTokens.findOne({
      where: { token: refreshToken },
    });

    if (!storedToken) {
      return res.status(404).json({ message: "Refresh token non trouvé" });
    }

    storedToken.revoked_at = new Date();
    await storedToken.save();

    res.json({ message: "Déconnexion réussie" });
  } catch (error: any) {
    res.status(500).json({
      message: "Erreur lors de la déconnexion",
      error: error.message,
    });
  }
};