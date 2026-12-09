
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

// Environment variables
dotenv.config();

const app = express();

// Current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// React frontend build folder
const frontendPath = path.resolve(__dirname, "../frontend/dist");

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
  })
);

// General middleware
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// API routes
app.use("/api/auth", authRoutes);

// API 404 handler
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

// Serve React frontend static files
app.use(express.static(frontendPath));

// React frontend routing fallback
app.use((req, res, next) => {
  if (req.method !== "GET") {
    return next();
  }

  if (req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(
    path.join(frontendPath, "index.html"),
    (error) => {
      if (error) {
        next(error);
      }
    }
  );
});

// General 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Page not found."
  });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
      console.log("Frontend and API are ready.");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
