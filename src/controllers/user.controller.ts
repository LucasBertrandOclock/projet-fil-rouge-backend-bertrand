import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import { Users } from "../models/users.model";
import { controllerWrapper } from "../utils/controllerWrapper";
import { AppError } from "../middlewares/errorHandler";

export const createUser = controllerWrapper(async (req: Request, res: Response, next: NextFunction) => {
  const { password, ...userData } = req.body;

  if (!password) {
    return next(new AppError("Le mot de passe est requis", 400));
  }

  const password_hash = await bcrypt.hash(password, 10);

  const user = await Users.create({
    ...userData,
    password_hash,
  });

  const userResponse = user.toJSON() as any;
  delete userResponse.password_hash;
  res.status(201).json({
    success: true,
    data: userResponse
  });
});

export const getUsers = controllerWrapper(async (_req: Request, res: Response, next: NextFunction) => {
  const users = await Users.findAll({
    attributes: { exclude: ['password_hash'] },
  });

  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

export const getUserById = controllerWrapper(async (req: Request, res: Response, next: NextFunction) => {
  const user = await Users.findByPk(req.params.id, {
    attributes: { exclude: ['password_hash'] },
  });

  if (!user) {
    return next(new AppError("Utilisateur non trouvé", 404));
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

export const updateUser = controllerWrapper(async (req: Request, res: Response, next: NextFunction) => {
  const { password, ...userData } = req.body;
  let updateData: any = { ...userData };

  if (password) {
    const password_hash = await bcrypt.hash(password, 10);
    updateData.password_hash = password_hash;
  }

  const [updated] = await Users.update(updateData, {
    where: { id_user: req.params.id },
  });

  if (!updated) {
    return next(new AppError("Utilisateur non trouvé", 404));
  }

  const updatedUser = await Users.findByPk(req.params.id, {
    attributes: { exclude: ['password_hash'] },
  });

  res.status(200).json({
    success: true,
    data: updatedUser
  });
});

export const deleteUser = controllerWrapper(async (req: Request, res: Response, next: NextFunction) => {
  const deleted = await Users.destroy({ where: { id_user: req.params.id } });

  if (!deleted) {
    return next(new AppError("Utilisateur non trouvé", 404));
  }

  res.status(200).json({
    success: true,
    message: "Utilisateur supprimé"
  });
});
