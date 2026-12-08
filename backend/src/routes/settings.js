import { Router } from "express";

const router = Router();

// GET /api/settings/logo - return logo URL
router.get("/logo", (req, res) => {
  const logoUrl = process.env.LOGO_URL || "/images/logo.png";
  res.json({ logoUrl });
});

export default router;
