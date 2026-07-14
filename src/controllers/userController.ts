import { Request, Response } from "express";

// GET /hello
export const hello = (req: Request, res: Response): void => {
  res.send("Hello World");
};

// GET /profile/:name
export const profile = (req: Request, res: Response): void => {
  const { name } = req.params;

  res.send(`Halo ${name}`);
};

// POST /login
export const login = (req: Request, res: Response): void => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "12345") {
    res.json({
      success: true,
      message: "Login berhasil",
    });
  } else {
    res.json({
      success: false,
      message: "Email atau password salah",
    });
  }
};
