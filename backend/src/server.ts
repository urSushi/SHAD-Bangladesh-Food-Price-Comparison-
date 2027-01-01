import express from "express";
import cors from "cors";
import { ENV } from "./config/env.js";
import { initDatabase } from "./db/initDb.js";
import authRoutes from "./routes/authRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";
import couponRoutes from "./routes/couponRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import syncRoutes from "./routes/syncRoutes.js";

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "SHAD - Bangladesh Food Price Comparison Engine (Trivago for Food)",
    version: "2.0.0",
    platforms: ["Pathao Food", "foodpanda", "Foodi"],
    timestamp: new Date().toISOString(),
  });
});

// Mount Routes
app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/sync", syncRoutes);

// Error Handling Middleware
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[Server Error]:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error occurred.",
  });
});

async function startServer() {
  try {
    await initDatabase();

    app.listen(ENV.PORT, () => {
      console.log(`\n========================================================================`);
      console.log(`[SERVER] SHAD Backend Server running on http://localhost:${ENV.PORT}`);
      console.log(`[API] API Endpoints available at http://localhost:${ENV.PORT}/api/`);
      console.log(`[COMPARE] Ready to compare Pathao Food, Foodpanda & Foodi!`);
      console.log(`[AUTH] Admin Credentials: ${ENV.ADMIN_EMAIL} / ${ENV.ADMIN_PASSWORD}`);
      console.log(`[DEMO] User Demo: foodie@shad.com / User123!`);
      console.log(`========================================================================\n`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
