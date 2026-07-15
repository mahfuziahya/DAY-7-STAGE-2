import { Request, Response } from "express";
import prisma from "../lib/prisma";

// CREATE USER
export const createUser = async (req: Request, res: Response): Promise<void> => {
  const { name, email } = req.body;

  const user = await prisma.user.create({
    data: {
      name,
      email,
    },
  });

  res.json(user);
};

// GET USERS
export const getUsers = async (req: Request, res: Response): Promise<void> => {
  const users = await prisma.user.findMany({
    include: {
      products: true,
    },
  });

  res.json(users);
};
