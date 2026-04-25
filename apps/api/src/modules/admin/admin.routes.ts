import { Router } from "express";

export const adminRouter = Router();

adminRouter.get("/dashboard", (_req, res) => {
  res.json({
    revenue: 184200,
    orders: 2481,
    returningCustomers: 0.61,
    averageOrderValue: 212,
    lowStockProducts: 4,
    pendingReviews: 18
  });
});

adminRouter.get("/coupons", (_req, res) => {
  res.json({
    items: [
      { code: "PRIVATE10", discountType: "percentage", amount: 10, active: true },
      { code: "WELCOME25", discountType: "fixed", amount: 25, active: true }
    ]
  });
});

