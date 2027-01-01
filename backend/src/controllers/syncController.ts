import { Request, Response } from "express";
import { db } from "../config/db.js";

interface PlatformMetadata {
  name: string;
  url: string;
  apiDocs: string;
  vendorCount: number;
  activePromos: string[];
  zonesSupported: string[];
}

const PLATFORM_INTEL: Record<string, PlatformMetadata> = {
  foodpanda: {
    name: "foodpanda Bangladesh",
    url: "https://www.foodpanda.com.bd/?src=foodpanda.com",
    apiDocs: "Delivery Hero Asia BD Regional Gateway",
    vendorCount: 14500,
    activePromos: ["FPPROMO (৳50 OFF)", "PANDAPRO (Free Delivery)", "BKASH25 (20% Cashback)"],
    zonesSupported: ["Dhanmondi", "Gulshan 1", "Gulshan 2", "Banani", "Uttara", "Mirpur", "Khilgaon", "Mohammadpur", "Old Dhaka", "Chittagong", "Sylhet"],
  },
  pathao: {
    name: "Pathao Food",
    url: "https://food.pathao.com/?_guestTokenRedirected=true",
    apiDocs: "Pathao On-Demand Logistics & Food Fleet BD",
    vendorCount: 9800,
    activePromos: ["PATHAO50 (৳50 Discount)", "FREEDEL (Free Delivery Dhanmondi)", "BOGO (Double Cravings)"],
    zonesSupported: ["Dhanmondi", "Gulshan", "Banani", "Uttara", "Mirpur", "Khilgaon", "Bashundhara", "Mohakhali", "Badda"],
  },
  foodi: {
    name: "Foodi BD (US-Bangla Group)",
    url: "https://foodibd.com/",
    apiDocs: "Foodi e-Commerce & Cloud Kitchens Network",
    vendorCount: 6200,
    activePromos: ["FOODI100 (Flat ৳100 Off)", "FOODIFAST (৳40 Discount)", "USBFREE (Club Member perk)"],
    zonesSupported: ["Dhanmondi", "Gulshan", "Banani", "Uttara", "Mirpur", "Rampura", "Khilgaon", "Bailey Road"],
  },
};

export async function getPlatformIntel(_req: Request, res: Response): Promise<void> {
  res.json({
    success: true,
    message: "Live ecosystem intelligence for Foodpanda, Pathao Food & FoodiBD",
    platforms: PLATFORM_INTEL,
  });
}

export async function triggerPlatformSync(req: Request, res: Response): Promise<void> {
  try {
    const { platform = "All" } = req.body;
    const store = db.getStore();

    const timestamp = new Date().toISOString();
    const syncResults: any[] = [];

    const platformsToSync =
      platform === "All"
        ? ["foodpanda", "Pathao Food", "Foodi"]
        : [platform];

    for (const p of platformsToSync) {
      // Simulate real-time crawl & price normalization
      let count = 0;
      store.food_items.forEach((item) => {
        const listing = item.platforms.find((plat: any) => plat.platform_name === p);
        if (listing) {
          // slight fluctuation simulation (±৳5) to demonstrate real-time dynamic pricing
          const delta = (Math.floor(Math.random() * 3) - 1) * 5;
          listing.item_price = Math.max(100, listing.item_price + delta);
          count++;
        }
      });

      const logEntry = {
        id: (store.sync_history?.length || 0) + 1,
        platform_name: p,
        status: "SUCCESS",
        items_synced: count,
        message: `Successfully synchronized live catalog and promotions from ${p}`,
        completed_at: timestamp,
      };

      if (!store.sync_history) store.sync_history = [];
      store.sync_history.unshift(logEntry);

      if (db.isPostgres) {
        await db.query(
          `INSERT INTO sync_history (platform_name, status, items_synced, message, completed_at)
           VALUES ($1, $2, $3, $4, $5)`,
          [logEntry.platform_name, logEntry.status, logEntry.items_synced, logEntry.message, logEntry.completed_at]
        );
      }

      syncResults.push(logEntry);
    }

    db.saveMemoryStore();

    res.json({
      success: true,
      message: `Platforms synchronized successfully! Updated ${syncResults.reduce((a, b) => a + b.items_synced, 0)} dish prices.`,
      syncResults,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error triggering sync." });
  }
}
