import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const ENV = {
  PORT: parseInt(process.env.PORT || "5000", 10),
  NODE_ENV: process.env.NODE_ENV || "development",
  DATABASE_URL:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/shad_food_db",
  JWT_SECRET: process.env.JWT_SECRET || "shad-bangladesh-food-trivago-secret-2026",
  JWT_EXPIRES_IN: "7d",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || "admin@shad.com",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "Admin123!",
};
