import { Request, Response } from "express";
import { db } from "../config/db.js";

export async function getCoupons(req: Request, res: Response): Promise<void> {
  try {
    const { platform } = req.query;
    const store = db.getStore();

    if (db.isPostgres) {
      let sql = "SELECT * FROM coupons WHERE is_active = TRUE";
      const params: any[] = [];
      if (platform && platform !== "All") {
        sql += " AND (platform_name = $1 OR platform_name = 'All')";
        params.push(platform);
      }
      sql += " ORDER BY discount_value DESC";
      const result = await db.query(sql, params);
      res.json({ success: true, count: result.rowCount, data: result.rows });
      return;
    }

    let coupons = store.coupons.filter((c) => c.is_active);
    if (platform && platform !== "All") {
      coupons = coupons.filter((c) => c.platform_name === platform || c.platform_name === "All");
    }

    res.json({ success: true, count: coupons.length, data: coupons });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching coupons." });
  }
}

export function calculateBestCoupon(req: Request, res: Response): void {
  try {
    const { platform_name, subtotal } = req.body;
    const amount = Number(subtotal);

    if (isNaN(amount) || amount <= 0) {
      res.status(400).json({ success: false, message: "Valid subtotal amount is required." });
      return;
    }

    const store = db.getStore();
    const applicable = store.coupons.filter(
      (c) =>
        c.is_active &&
        (c.platform_name === platform_name || c.platform_name === "All") &&
        amount >= c.min_order
    );

    if (applicable.length === 0) {
      res.json({
        success: true,
        bestCoupon: null,
        discountAmount: 0,
        finalTotal: amount,
        message: "No active coupon qualifies for this order amount yet.",
      });
      return;
    }

    let bestCoupon: any = null;
    let maxSavings = 0;

    for (const c of applicable) {
      let savings = 0;
      if (c.discount_type === "fixed") {
        savings = Math.min(c.discount_value, amount);
      } else if (c.discount_type === "percentage") {
        savings = (amount * c.discount_value) / 100;
        if (c.max_discount) savings = Math.min(savings, c.max_discount);
      } else if (c.discount_type === "free_delivery") {
        savings = c.discount_value; // Estimated free delivery discount
      }

      if (savings > maxSavings) {
        maxSavings = savings;
        bestCoupon = c;
      }
    }

    res.json({
      success: true,
      bestCoupon,
      discountAmount: Math.round(maxSavings),
      finalTotal: Math.max(0, Math.round(amount - maxSavings)),
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error calculating coupon savings." });
  }
}
