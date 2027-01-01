import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { db } from "../config/db.js";

export async function getAdminStats(_req: AuthRequest, res: Response): Promise<void> {
  try {
    const store = db.getStore();

    if (db.isPostgres) {
      const dishesCount = await db.query("SELECT COUNT(*) as count FROM food_items");
      const restCount = await db.query("SELECT COUNT(*) as count FROM restaurants");
      const couponCount = await db.query("SELECT COUNT(*) as count FROM coupons WHERE is_active = TRUE");
      const usersCount = await db.query("SELECT COUNT(*) as count FROM users");
      const syncLogs = await db.query("SELECT * FROM sync_history ORDER BY completed_at DESC LIMIT 5");

      res.json({
        success: true,
        stats: {
          totalDishes: parseInt(dishesCount.rows[0].count, 10),
          totalVendors: parseInt(restCount.rows[0].count, 10),
          activeCoupons: parseInt(couponCount.rows[0].count, 10),
          totalUsers: parseInt(usersCount.rows[0].count, 10),
          avgSavingsBdt: 72,
          lastSync: syncLogs.rows[0]?.completed_at || new Date().toISOString(),
          databaseEngine: "PostgreSQL 18.6",
        },
        recentSyncs: syncLogs.rows,
      });
      return;
    }

    res.json({
      success: true,
      stats: {
        totalDishes: store.food_items.length,
        totalVendors: store.restaurants.length,
        activeCoupons: store.coupons.filter((c) => c.is_active).length,
        totalUsers: store.users.length,
        avgSavingsBdt: 74,
        lastSync: store.sync_history[0]?.completed_at || new Date().toISOString(),
        databaseEngine: "Shad High-Performance Persistent Storage",
      },
      recentSyncs: store.sync_history,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching admin stats." });
  }
}

export async function addFoodItem(req: AuthRequest, res: Response): Promise<void> {
  try {
    const {
      restaurant_id,
      name,
      category,
      description,
      rating = 4.5,
      is_popular = false,
      is_veg = false,
      platforms,
    } = req.body;

    if (!restaurant_id || !name || !category) {
      res.status(400).json({ success: false, message: "Restaurant, name and category are required." });
      return;
    }

    const store = db.getStore();
    const newId = store.food_items.length > 0 ? Math.max(...store.food_items.map((f) => f.id)) + 1 : 1;

    const formattedPlatforms = (platforms && platforms.length > 0)
      ? platforms
      : [
          {
            platform_name: "Pathao Food",
            item_price: 350,
            delivery_fee: 30,
            platform_fee: 5,
            eta: "25–35 min",
            url: "https://food.pathao.com/",
            is_available: true,
          },
          {
            platform_name: "foodpanda",
            item_price: 360,
            delivery_fee: 35,
            platform_fee: 7,
            eta: "30–40 min",
            url: "https://www.foodpanda.com.bd/",
            is_available: true,
          },
          {
            platform_name: "Foodi",
            item_price: 345,
            delivery_fee: 30,
            platform_fee: 0,
            eta: "25–40 min",
            url: "https://foodibd.com/",
            is_available: true,
          },
        ];

    const newItem = {
      id: newId,
      restaurant_id: Number(restaurant_id),
      name,
      category,
      description: description || "",
      rating: Number(rating),
      reviews_count: "100",
      is_popular: Boolean(is_popular),
      is_veg: Boolean(is_veg),
      platforms: formattedPlatforms,
    };

    if (db.isPostgres) {
      await db.query(
        `INSERT INTO food_items (id, restaurant_id, name, category, description, rating, reviews_count, is_popular, is_veg)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [newItem.id, newItem.restaurant_id, newItem.name, newItem.category, newItem.description, newItem.rating, newItem.reviews_count, newItem.is_popular, newItem.is_veg]
      );

      for (const p of formattedPlatforms) {
        await db.query(
          `INSERT INTO platform_listings (food_item_id, platform_name, item_price, delivery_fee, platform_fee, eta, url, is_available)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [newItem.id, p.platform_name, p.item_price, p.delivery_fee, p.platform_fee || 0, p.eta, p.url, p.is_available ?? true]
        );
      }
    }

    store.food_items.push(newItem);
    db.saveMemoryStore();

    res.status(201).json({ success: true, message: "Food item added successfully!", data: newItem });
  } catch (err: any) {
    console.error("Add Food Error:", err);
    res.status(500).json({ success: false, message: "Error adding food item." });
  }
}

export async function deleteFoodItem(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = Number(req.params.id);
    const store = db.getStore();

    if (db.isPostgres) {
      await db.query("DELETE FROM food_items WHERE id = $1", [id]);
    }

    const idx = store.food_items.findIndex((f) => f.id === id);
    if (idx > -1) {
      store.food_items.splice(idx, 1);
      db.saveMemoryStore();
    }

    res.json({ success: true, message: "Item deleted successfully." });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error deleting food item." });
  }
}

export async function addCoupon(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { platform_name, code, discount_type, discount_value, min_order, max_discount, description, expires_at } = req.body;

    if (!platform_name || !code || !discount_value) {
      res.status(400).json({ success: false, message: "Platform, code and discount value are required." });
      return;
    }

    const store = db.getStore();
    const newId = store.coupons.length > 0 ? Math.max(...store.coupons.map((c) => c.id)) + 1 : 1;

    const newCoupon = {
      id: newId,
      platform_name,
      code: String(code).toUpperCase().trim(),
      discount_type: discount_type || "fixed",
      discount_value: Number(discount_value),
      min_order: Number(min_order || 0),
      max_discount: max_discount ? Number(max_discount) : undefined,
      description: description || `Save on ${platform_name}`,
      is_active: true,
      expires_at: expires_at || "Valid this month",
    };

    if (db.isPostgres) {
      await db.query(
        `INSERT INTO coupons (id, platform_name, code, discount_type, discount_value, min_order, max_discount, description, is_active, expires_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [newCoupon.id, newCoupon.platform_name, newCoupon.code, newCoupon.discount_type, newCoupon.discount_value, newCoupon.min_order, newCoupon.max_discount || null, newCoupon.description, true, newCoupon.expires_at]
      );
    }

    store.coupons.push(newCoupon);
    db.saveMemoryStore();

    res.status(201).json({ success: true, message: "Coupon created successfully!", data: newCoupon });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error adding coupon." });
  }
}

export async function deleteCoupon(req: AuthRequest, res: Response): Promise<void> {
  try {
    const id = Number(req.params.id);
    const store = db.getStore();

    if (db.isPostgres) {
      await db.query("DELETE FROM coupons WHERE id = $1", [id]);
    }

    const idx = store.coupons.findIndex((c) => c.id === id);
    if (idx > -1) {
      store.coupons.splice(idx, 1);
      db.saveMemoryStore();
    }

    res.json({ success: true, message: "Coupon deleted successfully." });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error deleting coupon." });
  }
}

export async function getUsers(_req: AuthRequest, res: Response): Promise<void> {
  try {
    const store = db.getStore();

    if (db.isPostgres) {
      const result = await db.query(
        "SELECT id, name, email, role, phone, default_location, created_at FROM users ORDER BY id ASC"
      );
      res.json({ success: true, count: result.rowCount, data: result.rows });
      return;
    }

    const safeUsers = store.users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      phone: u.phone,
      default_location: u.default_location,
      created_at: u.created_at,
    }));

    res.json({ success: true, count: safeUsers.length, data: safeUsers });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching users." });
  }
}
