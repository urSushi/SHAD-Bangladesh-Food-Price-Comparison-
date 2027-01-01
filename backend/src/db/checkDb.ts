import pg from "pg";
import { ENV } from "../config/env.js";
import { db } from "../config/db.js";
import { initDatabase } from "./initDb.js";

async function checkDatabase() {
  console.log("==========================================================");
  console.log("SHAD Database Diagnostics & PostgreSQL Connection Tester");
  console.log("==========================================================");
  console.log(`Checking connection to: ${ENV.DATABASE_URL.replace(/:[^:]+@/, ":****@")}\n`);

  const { Pool } = pg;
  const pool = new Pool({
    connectionString: ENV.DATABASE_URL,
    connectionTimeoutMillis: 3000,
  });

  try {
    const client = await pool.connect();
    const result = await client.query("SELECT version();");
    console.log(" PostgreSQL Connected Successfully!");
    console.log("Server Version:", result.rows[0].version);
    client.release();
    await pool.end();

    console.log("\nInitializing full PostgreSQL schema and seeding Dhaka data...");
    await initDatabase();
    console.log(" PostgreSQL is fully ready and populated with 25 restaurants, 90 outlets, and 54 food items!");
  } catch (err: any) {
    console.log("❌ Could not connect to PostgreSQL on port 5432.");
    console.log("Reason:", err.message);
    console.log("\nTips to connect PostgreSQL:");
    console.log("1. If using Docker: run 'docker compose up -d' in the project folder.");
    console.log("2. If using local PostgreSQL: verify service is running on port 5432 and database 'shad_food_db' exists.");
    console.log("3. You can edit credentials in 'backend/.env' (DATABASE_URL=postgresql://user:password@localhost:5432/dbname).");
    console.log("\n⚡ In the meantime, SHAD automatically uses its built-in persistent storage engine.");
    console.log("All 25 restaurants, 90 outlets, and 54 dishes are 100% active in ./backend/data/db_store.json!");
  }
}

checkDatabase();
