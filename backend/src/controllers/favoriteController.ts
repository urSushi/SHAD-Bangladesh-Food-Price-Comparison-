import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { db } from "../config/db.js";

export async function getFavorites(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    const store = db.getStore();

    if (db.isPostgres) {
      const result = await db.query(
        `SELECT 
          f.id,
          f.name,
          f.category,
          f.description,
          f.rating,
          f.reviews_count as reviews,
          r.name as restaurant,
          COALESCE(
            json_agg(
              json_build_object(
                'name', p.platform_name,
                'item', p.item_price::int,
                'delivery', p.delivery_fee::int,
                'eta', p.eta,
                'url', p.url
              )
            ) FILTER (WHERE p.id IS NOT NULL), '[]'
          ) as platforms
        FROM favorites fav
        JOIN food_items f ON fav.food_item_id = f.id
        JOIN restaurants r ON f.restaurant_id = r.id
        LEFT JOIN platform_listings p ON f.id = p.food_item_id
        WHERE fav.user_id = $1
        GROUP BY f.id, r.id, fav.id
        ORDER BY fav.created_at DESC`,
        [userId]
      );
      res.json({ success: true, count: result.rowCount, data: result.rows });
      return;
    }

    const favs = store.favorites.filter((f) => f.user_id === userId);
    const favItemIds = favs.map((f) => f.food_item_id);
    const items = store.food_items
      .filter((food) => favItemIds.includes(food.id))
      .map((food) => {
        const rest = store.restaurants.find((r) => r.id === food.restaurant_id);
        return {
          ...food,
          restaurant: rest?.name || "Restaurant",
          platforms: food.platforms.map((p: any) => ({
            name: p.platform_name,
            item: p.item_price,
            delivery: p.delivery_fee,
            eta: p.eta,
            url: p.url,
          })),
        };
      });

    res.json({ success: true, count: items.length, data: items });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching favorites." });
  }
}

export async function toggleFavorite(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    const { food_item_id } = req.body;
    const foodId = Number(food_item_id);

    if (!foodId) {
      res.status(400).json({ success: false, message: "Valid food_item_id is required." });
      return;
    }

    if (db.isPostgres) {
      const existing = await db.query(
        "SELECT id FROM favorites WHERE user_id = $1 AND food_item_id = $2",
        [userId, foodId]
      );

      if (existing.rowCount && existing.rowCount > 0) {
        await db.query("DELETE FROM favorites WHERE user_id = $1 AND food_item_id = $2", [
          userId,
          foodId,
        ]);
        res.json({ success: true, isFavorite: false, message: "Item removed from favorites." });
        return;
      }

      await db.query("INSERT INTO favorites (user_id, food_item_id) VALUES ($1, $2)", [
        userId,
        foodId,
      ]);
      res.json({ success: true, isFavorite: true, message: "Item added to favorites." });
      return;
    }

    const store = db.getStore();
    const index = store.favorites.findIndex(
      (f) => f.user_id === userId && f.food_item_id === foodId
    );

    if (index > -1) {
      store.favorites.splice(index, 1);
      db.saveMemoryStore();
      res.json({ success: true, isFavorite: false, message: "Item removed from favorites." });
      return;
    }

    const newFavId = store.favorites.length > 0 ? Math.max(...store.favorites.map((f) => f.id)) + 1 : 1;
    store.favorites.push({
      id: newFavId,
      user_id: userId,
      food_item_id: foodId,
      created_at: new Date().toISOString(),
    });
    db.saveMemoryStore();

    res.json({ success: true, isFavorite: true, message: "Item added to favorites." });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error toggling favorite." });
  }
}
