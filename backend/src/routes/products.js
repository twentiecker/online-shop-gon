import { Router } from "express";
import { products } from "../data/products.js";

const router = Router();

// GET /api/products - return all products
router.get("/", (req, res) => {
  res.json(products);
});

// GET /api/products/:id - return single product
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

export default router;