import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import productsRouter from "./routes/products.js";
import settingsRouter from "./routes/settings.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Base path: empty in development, /store-api in production
const BASE_PATH = (() => {
  const raw = (process.env.BASE_PATH || "")
    .trim()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");
  return raw ? `/${raw}` : "";
})();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());

// Root endpoint
app.get(`${BASE_PATH}/`, (req, res) => {
  res.json({
    success: true,
    message: "GON Backend API is running",
    environment: process.env.NODE_ENV || "development",
  });
});

// Serve static images
app.use(
  `${BASE_PATH}/images`,
  express.static(join(__dirname, "..", "public", "images")),
);

// API Routes
app.use(`${BASE_PATH}/api/products`, productsRouter);
app.use(`${BASE_PATH}/api/settings`, settingsRouter);

// Health check
app.get(`${BASE_PATH}/api/health`, (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Base path: ${BASE_PATH || "/"}`);
  console.log(`API: ${BASE_PATH}/api/products`);
  console.log(`Settings: ${BASE_PATH}/api/settings/logo`);
  console.log(`Health: ${BASE_PATH}/api/health`);
  console.log(`Images: ${BASE_PATH}/images/`);
});
