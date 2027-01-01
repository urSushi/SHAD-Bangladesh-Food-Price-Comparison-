import bcrypt from "bcryptjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { db } from "../config/db.js";
import { ENV } from "../config/env.js";
import {
  seedRestaurants,
  seedFoodItems,
  seedCoupons,
} from "./seedData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function initDatabase(): Promise<void> {
  await db.init();

  const adminPassHash = await bcrypt.hash(ENV.ADMIN_PASSWORD, 10);
  const userPassHash = await bcrypt.hash("User123!", 10);

  if (db.isPostgres) {
    try {
      console.log("[DB Init] Executing PostgreSQL DDL schema...");
      const schemaSql = fs.readFileSync(path.resolve(__dirname, "schema.sql"), "utf-8");
      await db.query(schemaSql);

      // Seed Admin
      const adminCheck = await db.query("SELECT id FROM users WHERE email = $1", [ENV.ADMIN_EMAIL]);
      if (adminCheck.rowCount === 0) {
        await db.query(
          `INSERT INTO users (name, email, password_hash, role, phone, default_location)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          ["Shad System Admin", ENV.ADMIN_EMAIL, adminPassHash, "admin", "+8801700000001", "Gulshan 1, Dhaka"]
        );
        console.log(`[DB Init] Created Default Admin: ${ENV.ADMIN_EMAIL} (Password: ${ENV.ADMIN_PASSWORD})`);
      }

      // Seed Demo User
      const userCheck = await db.query("SELECT id FROM users WHERE email = $1", ["foodie@shad.com"]);
      if (userCheck.rowCount === 0) {
        await db.query(
          `INSERT INTO users (name, email, password_hash, role, phone, default_location)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          ["Rafiqul Islam", "foodie@shad.com", userPassHash, "user", "+8801800000002", "Dhanmondi, Dhaka"]
        );
        console.log("[DB Init] Created Demo User: foodie@shad.com (Password: User123!)");
      }

      // Seed Restaurants and Branches
      const restCount = await db.query("SELECT COUNT(*) as count FROM restaurants");
      if (parseInt(restCount.rows[0].count, 10) === 0) {
        console.log("[DB Init] Seeding restaurants and branch outlets into PostgreSQL...");
        for (const r of seedRestaurants) {
          await db.query(
            `INSERT INTO restaurants (id, name, slug, cuisine, rating, reviews_count, logo_url, address, locations)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name`,
            [r.id, r.name, r.slug, r.cuisine, r.rating, r.reviews_count, r.logo_url, r.address, r.locations]
          );

          if (r.branches && r.branches.length > 0) {
            for (const b of r.branches) {
              await db.query(
                `INSERT INTO restaurant_branches (id, restaurant_id, name, area, address, latitude, longitude, phone, opening_hours, is_open)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
                 ON CONFLICT (id) DO NOTHING`,
                [b.id, r.id, b.name, b.area, b.address, b.latitude, b.longitude, b.phone, b.opening_hours, b.is_open]
              );
            }
          }
        }
      }

      // Seed Food Items & Platform Listings
      const foodCount = await db.query("SELECT COUNT(*) as count FROM food_items");
      if (parseInt(foodCount.rows[0].count, 10) === 0) {
        console.log("[DB Init] Seeding food items & platform listings into PostgreSQL...");
        for (const f of seedFoodItems) {
          await db.query(
            `INSERT INTO food_items (id, restaurant_id, name, category, description, rating, reviews_count, is_popular, is_veg)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
            [f.id, f.restaurant_id, f.name, f.category, f.description, f.rating, f.reviews_count, f.is_popular, f.is_veg]
          );

          for (const p of f.platforms) {
            await db.query(
              `INSERT INTO platform_listings (food_item_id, platform_name, item_price, delivery_fee, platform_fee, eta, url, discount_label, is_available)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
               ON CONFLICT (food_item_id, platform_name) DO UPDATE 
               SET item_price = EXCLUDED.item_price, delivery_fee = EXCLUDED.delivery_fee, eta = EXCLUDED.eta`,
              [f.id, p.platform_name, p.item_price, p.delivery_fee, p.platform_fee, p.eta, p.url, p.discount_label, p.is_available]
            );
          }
        }
      }

      // Seed Coupons
      const couponCount = await db.query("SELECT COUNT(*) as count FROM coupons");
      if (parseInt(couponCount.rows[0].count, 10) === 0) {
        console.log("[DB Init] Seeding active coupons into PostgreSQL...");
        for (const c of seedCoupons) {
          await db.query(
            `INSERT INTO coupons (id, platform_name, code, discount_type, discount_value, min_order, max_discount, description, is_active, expires_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
            [c.id, c.platform_name, c.code, c.discount_type, c.discount_value, c.min_order, c.max_discount || null, c.description, c.is_active, c.expires_at]
          );
        }
      }

      console.log("[DB Init] PostgreSQL initialization and seeding complete!");
    } catch (err) {
      console.error("[DB Init] PostgreSQL schema creation failed, falling back to local store:", err);
      db.isPostgres = false;
    }
  }

  // Ensure store in memory always has full dataset cache
  const store = db.getStore();

  if (!store.users || store.users.length === 0) {
    store.users = [
      {
        id: 1,
        name: "Shad System Admin",
        email: ENV.ADMIN_EMAIL.toLowerCase(),
        password_hash: adminPassHash,
        role: "admin",
        phone: "+8801700000001",
        default_location: "Gulshan 1, Dhaka",
        avatar_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 2,
        name: "Rafiqul Islam",
        email: "foodie@shad.com",
        password_hash: userPassHash,
        role: "user",
        phone: "+8801800000002",
        default_location: "Dhanmondi, Dhaka",
        avatar_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
    console.log(`[DB Init] Initialized store admin (${ENV.ADMIN_EMAIL}) and user (foodie@shad.com)`);
  }

  if (!store.restaurants || store.restaurants.length < seedRestaurants.length || !store.restaurants[0]?.branches) {
    store.restaurants = JSON.parse(JSON.stringify(seedRestaurants));
    console.log(`[DB Init] Populated ${store.restaurants.length} restaurants with multi-branch configurations.`);
  }

  if (!store.food_items || store.food_items.length < seedFoodItems.length) {
    store.food_items = JSON.parse(JSON.stringify(seedFoodItems));
    console.log(`[DB Init] Populated ${store.food_items.length} food items with multi-platform comparisons.`);
  }

  if (!store.coupons || store.coupons.length === 0) {
    store.coupons = [...seedCoupons];
  }

  if (!store.favorites) store.favorites = [];
  if (!store.price_alerts) store.price_alerts = [];
  if (!store.sync_history) {
    store.sync_history = [
      {
        id: 1,
        platform_name: "foodpanda",
        status: "SUCCESS",
        items_synced: 18,
        message: "Synchronized live Dhaka foodpanda menus and active vouchers",
        completed_at: new Date().toISOString(),
      },
      {
        id: 2,
        platform_name: "Pathao Food",
        status: "SUCCESS",
        items_synced: 15,
        message: "Synchronized Pathao Food partner restaurants and delivery zones",
        completed_at: new Date().toISOString(),
      },
      {
        id: 3,
        platform_name: "Foodi",
        status: "SUCCESS",
        items_synced: 12,
        message: "Synchronized foodibd.com pricing and promo campaigns",
        completed_at: new Date().toISOString(),
      },
    ];
  }

  db.saveMemoryStore();
  const totalOutlets = store.restaurants.reduce((acc: number, r: any) => acc + (r.branches?.length || 0), 0);
  console.log(`[DB Init] Database ready: ${store.restaurants.length} restaurants, ${totalOutlets} outlets across Dhaka, and ${store.food_items.length} dishes.`);
}
