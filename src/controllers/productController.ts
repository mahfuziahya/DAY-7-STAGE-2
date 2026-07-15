import { Request, Response } from "express";
import prisma from "../lib/prisma";

// GET ALL PRODUCTS
export const getProducts = async (req: Request, res: Response): Promise<void> => {
  const minPrice = Number(req.query.minPrice) || 0;
  const take = Number(req.query.take) || undefined;
  const skip = Number(req.query.skip) || undefined;

  const sortBy = (req.query.sortBy as string) || "id";
  const order = (req.query.order as "asc" | "desc") || "asc";

  const products = await prisma.product.findMany({
    where: {
      price: {
        gte: minPrice,
      },
    },

    orderBy: {
      [sortBy]: order,
    },

    take,
    skip,

    include: {
      user: true,
    },
  });

  res.json(products);
};

// GET PRODUCT BY ID
export const getProductById = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);

  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      user: true,
    },
  });

  res.json(product);
};

// CREATE PRODUCT
export const createProduct = async (req: Request, res: Response): Promise<void> => {
  const { name, price, stock, category, userId } = req.body;

  const product = await prisma.product.create({
    data: {
      name,
      price,
      stock,
      category,
      userId,
    },
  });

  res.json(product);
};

// UPDATE PRODUCT
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);

  const { name, price, stock, category, userId } = req.body;

  const product = await prisma.product.update({
    where: {
      id,
    },
    data: {
      name,
      price,
      stock,
      category,
      userId,
    },
  });

  res.json(product);
};

// DELETE PRODUCT
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);

  await prisma.product.delete({
    where: {
      id,
    },
  });

  res.json({
    message: "Product berhasil dihapus",
  });
};
