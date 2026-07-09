import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { connectAllDatabases } from "./config/db";
import { errorHandler } from "./shared/middleware/errorHandler";
import authRoutes from "./modules/auth/auth.routes";
import courseRoutes from "./modules/courses/course.routes";
import paymentRoutes from "./modules/payments/payment.routes";

const app = express();

// ===== MIDDLEWARE =====
app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== HEALTH CHECK =====
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "VidyaPath API is running!",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// ===== ROUTES =====
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/courses", courseRoutes);
app.use("/api/v1/payments", paymentRoutes);

// ===== 404 HANDLER =====
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});


// ===== ERROR HANDLER =====
app.use(errorHandler);

// ===== START SERVER =====
const startServer = async () => {
  try {
    // Connect all databases
    await connectAllDatabases();

    // Start listening
    app.listen(env.PORT, () => {
      console.log("🚀 ================================");
      console.log(`🚀 Server running on port ${env.PORT}`);
      console.log(`🚀 Environment: ${env.NODE_ENV}`);
      console.log(`🚀 API URL: http://localhost:${env.PORT}/api/v1`);
      console.log("🚀 ================================");
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

export default app;