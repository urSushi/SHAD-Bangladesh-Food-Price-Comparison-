import { Request, Response } from "express";
import { db } from "../config/db.js";

const SUPPORTED_LOCATIONS = [
  "Dhanmondi, Dhaka",
  "Gulshan 1, Dhaka",
  "Gulshan 2, Dhaka",
  "Banani, Dhaka",
  "Uttara, Dhaka",
  "Mirpur 10, Dhaka",
  "Khilgaon, Dhaka",
  "Mohammadpur, Dhaka",
  "Bailey Road, Dhaka",
];

const CATEGORIES = [
  "All",
  "Bangladeshi",
  "Burgers",
  "Asian",
  "Indian",
  "Pizza",
  "Fast Food",
  "Vegetarian",
];

export async function getFoods(req: Request, res: Response): Promise<void> {
  try {
    const { category, search, sort, location = "Dhanmondi, Dhaka", restaurant_id } = req.query;
    const store = db.getStore();

    let items: any[] = [];

    if (db.isPostgres) {
      const result = await db.query(`
        SELECT 
          f.id,
          f.restaurant_id,
          f.name,
          f.category,
          f.description,
          f.rating,
          f.reviews_count as reviews,
          f.is_popular as popular,
          f.is_veg as veg,
          f.image_url,
          r.name as restaurant,
          r.slug as restaurant_slug,
          r.cuisine as restaurant_cuisine,
          r.address as restaurant_address,
          COALESCE(
            json_agg(
              json_build_object(
                'name', p.platform_name,
                'item', p.item_price::int,
                'delivery', p.delivery_fee::int,
                'platform_fee', p.platform_fee::int,
                'eta', p.eta,
                'url', p.url,
                'discount_label', p.discount_label,
                'is_available', p.is_available
              )
            ) FILTER (WHERE p.id IS NOT NULL), '[]'
          ) as platforms
        FROM food_items f
        JOIN restaurants r ON f.restaurant_id = r.id
        LEFT JOIN platform_listings p ON f.id = p.food_item_id
        GROUP BY f.id, r.id
        ORDER BY f.id ASC;
      `);
      items = result.rows;
    } else {
      items = store.food_items.map((food) => {
        const rest = store.restaurants.find((r) => r.id === food.restaurant_id);
        return {
          id: food.id,
          restaurant_id: food.restaurant_id,
          name: food.name,
          category: food.category,
          description: food.description,
          rating: food.rating,
          reviews: food.reviews_count,
          popular: food.is_popular,
          veg: food.is_veg,
          image_url: food.image_url,
          restaurant: rest?.name || "Restaurant",
          restaurant_slug: rest?.slug || "restaurant",
          restaurant_cuisine: rest?.cuisine || "",
          restaurant_address: rest?.address || "",
          platforms: food.platforms.map((p: any) => ({
            name: p.platform_name,
            item: p.item_price,
            delivery: p.delivery_fee,
            platform_fee: p.platform_fee || 0,
            eta: p.eta,
            url: p.url,
            discount_label: p.discount_label,
            is_available: p.is_available,
          })),
        };
      });
    }

    // Dynamic Location distance adjustment for authentic delivery fees
    const loc = String(location).trim();
    const adjustedItems = items.map((item) => {
      const isGulshanBanani = loc.includes("Gulshan") || loc.includes("Banani");
      const isUttara = loc.includes("Uttara");
      const isMirpur = loc.includes("Mirpur");

      const adjustedPlatforms = item.platforms.map((p: any) => {
        let delivery = p.delivery;
        // Minor area delivery adjustments for realism
        if (p.name === "Pathao Food") {
          delivery = isUttara ? delivery + 15 : isGulshanBanani && item.restaurant_address?.includes("Banani") ? delivery - 5 : delivery;
        } else if (p.name === "foodpanda") {
          delivery = isMirpur ? delivery + 10 : delivery;
        } else if (p.name === "Foodi") {
          delivery = isGulshanBanani ? 25 : delivery;
        }

        const total = p.item + delivery + (p.platform_fee || 0);
        return {
          ...p,
          delivery,
          total,
        };
      });

      const totals = adjustedPlatforms.map((p: any) => p.total);
      const minTotal = Math.min(...totals);
      const maxTotal = Math.max(...totals);
      const bestPlatform = adjustedPlatforms.find((p: any) => p.total === minTotal)?.name;
      const savings = Math.max(0, maxTotal - minTotal);

      return {
        ...item,
        platforms: adjustedPlatforms,
        bestDeal: {
          platform: bestPlatform,
          minTotal,
          maxTotal,
          savings,
        },
      };
    });

    // Filtering
    let filtered = adjustedItems;

    if (restaurant_id) {
      filtered = filtered.filter((f) => f.restaurant_id === parseInt(String(restaurant_id), 10));
    }

    if (category && category !== "All") {
      if (category === "Vegetarian") {
        filtered = filtered.filter((f) => f.veg);
      } else {
        filtered = filtered.filter((f) => f.category.toLowerCase() === String(category).toLowerCase());
      }
    }

    if (search) {
      const term = String(search).trim().toLowerCase();
      filtered = filtered.filter(
        (f) =>
          f.name.toLowerCase().includes(term) ||
          f.restaurant.toLowerCase().includes(term) ||
          f.category.toLowerCase().includes(term) ||
          f.description.toLowerCase().includes(term)
      );
    }

    // Sorting
    if (sort === "Lowest total") {
      filtered.sort((a, b) => a.bestDeal.minTotal - b.bestDeal.minTotal);
    } else if (sort === "Fastest delivery") {
      filtered.sort((a, b) => {
        const getEtaNum = (p: any[]) => parseInt(p[0]?.eta || "30", 10);
        return getEtaNum(a.platforms) - getEtaNum(b.platforms);
      });
    } else if (sort === "Top rated") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    res.json({
      success: true,
      count: filtered.length,
      location: loc,
      data: filtered,
    });
  } catch (err: any) {
    console.error("Get Foods Error:", err);
    res.status(500).json({ success: false, message: "Error fetching food comparisons." });
  }
}

export async function getFoodById(req: Request, res: Response): Promise<void> {
  try {
    const id = parseInt(req.params.id, 10);
    const store = db.getStore();

    let food: any = null;

    if (db.isPostgres) {
      const result = await db.query(
        `SELECT 
          f.id, f.restaurant_id, f.name, f.category, f.description, f.rating,
          f.reviews_count as reviews, f.is_popular as popular, f.is_veg as veg,
          r.name as restaurant, r.slug as restaurant_slug, r.cuisine as restaurant_cuisine,
          COALESCE(
            json_agg(
              json_build_object(
                'name', p.platform_name,
                'item', p.item_price::int,
                'delivery', p.delivery_fee::int,
                'platform_fee', p.platform_fee::int,
                'eta', p.eta,
                'url', p.url,
                'discount_label', p.discount_label,
                'is_available', p.is_available
              )
            ) FILTER (WHERE p.id IS NOT NULL), '[]'
          ) as platforms
        FROM food_items f
        JOIN restaurants r ON f.restaurant_id = r.id
        LEFT JOIN platform_listings p ON f.id = p.food_item_id
        WHERE f.id = $1
        GROUP BY f.id, r.id`,
        [id]
      );
      if (result.rowCount && result.rowCount > 0) food = result.rows[0];
    } else {
      const raw = store.food_items.find((f) => f.id === id);
      if (raw) {
        const rest = store.restaurants.find((r) => r.id === raw.restaurant_id);
        food = {
          ...raw,
          reviews: raw.reviews_count,
          popular: raw.is_popular,
          veg: raw.is_veg,
          restaurant: rest?.name || "Restaurant",
          restaurant_slug: rest?.slug || "restaurant",
          platforms: raw.platforms.map((p: any) => ({
            name: p.platform_name,
            item: p.item_price,
            delivery: p.delivery_fee,
            platform_fee: p.platform_fee || 0,
            eta: p.eta,
            url: p.url,
            discount_label: p.discount_label,
            is_available: p.is_available,
          })),
        };
      }
    }

    if (!food) {
      res.status(404).json({ success: false, message: "Food item not found." });
      return;
    }

    res.json({ success: true, data: food });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching food item." });
  }
}

export function getMetadata(_req: Request, res: Response): void {
  res.json({
    success: true,
    locations: SUPPORTED_LOCATIONS,
    categories: CATEGORIES,
    platforms: [
      { name: "Pathao Food", tone: "#e63a43", short: "P", domain: "food.pathao.com" },
      { name: "foodpanda", tone: "#d70f64", short: "fp", domain: "foodpanda.com.bd" },
      { name: "Foodi", tone: "#ef6a24", short: "F", domain: "foodibd.com" },
    ],
  });
}
