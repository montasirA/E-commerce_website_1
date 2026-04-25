import { Router } from "express";
import { mockOrders } from "../../data/mock";

export const orderRouter = Router();

orderRouter.get("/", (_req, res) => {
  res.json({ items: mockOrders, total: mockOrders.length });
});

orderRouter.get("/:id/tracking", (req, res) => {
  const order = mockOrders.find((item) => item.id === req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  return res.json({
    orderId: order.id,
    timeline: [
      { label: "Order placed", status: "done" },
      { label: "Payment confirmed", status: "done" },
      { label: "Preparing package", status: "active" },
      { label: "In transit", status: "upcoming" }
    ]
  });
});
