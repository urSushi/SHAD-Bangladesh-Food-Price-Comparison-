import pg from "pg";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ENV } from "./env.js";

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, "../../data");
const STORE_PATH = path.resolve(DATA_DIR, "db_store.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export type DbResult<T = any> = {
  rows: T[];
  rowCount: number;
};

class DatabaseManager {
  private pgPool: pg.Pool | null = null;
  public isPostgres = false;
  private memoryStore: Record<string, any[]> = {
    users: [],
    restaurants: [],
    food_items: [],
    platform_listings: [],
    coupons: [],
    favorites: [],
    price_alerts: [],
    sync_history: [],
  };

  constructor() {
    this.loadMemoryStore();
  }

  private loadMemoryStore() {
    try {
      if (fs.existsSync(STORE_PATH)) {
        const data = fs.readFileSync(STORE_PATH, "utf-8");
        this.memoryStore = { ...this.memoryStore, ...JSON.parse(data) };
      }
    } catch (err) {
      console.warn("[DB Store] Could not read existing local store, starting fresh:", err);
    }
  }

  public saveMemoryStore() {
    if (!this.isPostgres) {
      try {
        fs.writeFileSync(STORE_PATH, JSON.stringify(this.memoryStore, null, 2), "utf-8");
      } catch (err) {
        console.error("[DB Store] Error saving store:", err);
      }
    }
  }

  public async init(): Promise<void> {
    try {
      this.pgPool = new Pool({
        connectionString: ENV.DATABASE_URL,
        connectionTimeoutMillis: 2500,
      });

      const client = await this.pgPool.connect();
      await client.query("SELECT 1;");
      client.release();
      this.isPostgres = true;
      console.log(`[Database] Successfully connected to PostgreSQL at: ${ENV.DATABASE_URL.replace(/:[^:]+@/, ":****@")}`);
    } catch (err: any) {
      this.isPostgres = false;
      console.log("\n==========================================================================");
      console.log("[Database] Notice: PostgreSQL is not active on port 5432 or credentials mismatch.");
      console.log("           Details: " + (err?.message || "Connection refused"));
      console.log("[Database] Shad is running using its built-in persistent storage engine.");
      console.log("           Data is preserved in ./backend/data/db_store.json.");
      console.log("           To switch to PostgreSQL, start your service and set DATABASE_URL.");
      console.log("==========================================================================\n");
    }
  }

  public getStore() {
    return this.memoryStore;
  }

  public async query<T = any>(sql: string, params: any[] = []): Promise<DbResult<T>> {
    if (this.isPostgres && this.pgPool) {
      try {
        const res = await this.pgPool.query(sql, params);
        return {
          rows: res.rows as T[],
          rowCount: res.rowCount || 0,
        };
      } catch (err) {
        console.error("[PostgreSQL Query Error]:", err, "\nSQL:", sql);
        throw err;
      }
    }

    // High fidelity SQL-like in-memory query handler for fallback mode
    return this.fallbackQueryHandler<T>(sql, params);
  }

  private fallbackQueryHandler<T = any>(sql: string, params: any[] = []): DbResult<T> {
    const trimmed = sql.trim().toUpperCase();

    // Check Users lookup by email
    if (trimmed.startsWith("SELECT") && sql.includes("FROM users WHERE email = $1")) {
      const email = String(params[0]).toLowerCase();
      const user = this.memoryStore.users.find((u) => u.email.toLowerCase() === email);
      return { rows: (user ? [user] : []) as T[], rowCount: user ? 1 : 0 };
    }

    // Select user by ID
    if (trimmed.startsWith("SELECT") && sql.includes("FROM users WHERE id = $1")) {
      const id = Number(params[0]);
      const user = this.memoryStore.users.find((u) => u.id === id);
      return { rows: (user ? [user] : []) as T[], rowCount: user ? 1 : 0 };
    }

    // Insert user
    if (trimmed.startsWith("INSERT INTO USERS")) {
      const id = this.memoryStore.users.length > 0 ? Math.max(...this.memoryStore.users.map((u) => u.id)) + 1 : 1;
      const newUser = {
        id,
        name: params[0],
        email: String(params[1]).toLowerCase(),
        password_hash: params[2],
        role: params[3] || "user",
        phone: params[4] || null,
        default_location: params[5] || "Dhanmondi, Dhaka",
        avatar_url: params[6] || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      this.memoryStore.users.push(newUser);
      this.saveMemoryStore();
      return { rows: [newUser] as T[], rowCount: 1 };
    }

    // Generic fallback for custom handlers (delegated to controller services)
    return { rows: [] as T[], rowCount: 0 };
  }
}

export const db = new DatabaseManager();
