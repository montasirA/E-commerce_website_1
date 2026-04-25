import { Router } from "express";
import { mockProducts } from "../../data/mock";

export const productRouter = Router();

productRouter.get("/", (_req, res) => {
  res.json({ items: mockProducts, total: mockProducts.length });
});

productRouter.get("/featured", (_req, res) => {
  res.json({ items: mockProducts.filter((product) => product.featured) });
});

productRouter.get("/:slug", (req, res) => {
  const product = mockProducts.find((item) => item.slug === req.params.slug);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
});
