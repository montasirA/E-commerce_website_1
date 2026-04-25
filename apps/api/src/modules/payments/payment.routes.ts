import { Router } from "express";

export const paymentRouter = Router();

paymentRouter.post("/stripe/intent", (_req, res) => {
  res.json({
    message: "Create Stripe payment intent here",
    provider: "stripe"
  });
});

paymentRouter.post("/sslcommerz/session", (_req, res) => {
  res.json({
    message: "Create SSLCommerz payment session here",
    provider: "sslcommerz"
  });
});

