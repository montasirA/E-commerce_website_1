import { Router } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../../config/env";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const authRouter = Router();

authRouter.post("/login", (req, res) => {
  const payload = authSchema.safeParse(req.body);

  if (!payload.success) {
    return res.status(400).json({ message: "Invalid credentials payload" });
  }

  const token = jwt.sign(
    { sub: "admin_1", email: payload.data.email, role: "admin" },
    env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return res.json({
    token,
    user: {
      id: "admin_1",
      name: "Studio Admin",
      email: payload.data.email,
      role: "admin"
    }
  });
});

authRouter.post("/register", (req, res) => {
  const payload = authSchema.safeParse(req.body);

  if (!payload.success) {
    return res.status(400).json({ message: "Invalid registration payload" });
  }

  return res.status(201).json({
    message: "Registration endpoint ready for database persistence",
    user: {
      email: payload.data.email
    }
  });
});
