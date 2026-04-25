import { Router } from "express";
import { mockCustomers } from "../../data/mock";

export const customerRouter = Router();

customerRouter.get("/", (_req, res) => {
  res.json({ items: mockCustomers, total: mockCustomers.length });
});
