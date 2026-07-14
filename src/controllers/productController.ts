import { Request, Response } from "express";
import prisma from "../lib/prisma";

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  const products = await prisma.product.findMany();

  res.json(products);
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);

  const product = await prisma.product.findUnique({
    where: { id },
  });

  res.json(product);
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  const { name, price, stock, category } = req.body;

  const product = await prisma.product.create({
    data: {
      name,
      price,
      stock,
      category,
    },
  });

  res.json(product);
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);

  const { name, price, stock, category } = req.body;

  const product = await prisma.product.update({
    where: { id },
    data: {
      name,
      price,
      stock,
      category,
    },
  });

  res.json(product);
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);

  await prisma.product.delete({
    where: { id },
  });

  res.json({
    message: "Product berhasil dihapus",
  });
};
