import { Router } from "express";
import {
  getAdminStats,
  addFoodItem,
  deleteFoodItem,
  addCoupon,
  deleteCoupon,
  getUsers,
} from "../controllers/adminController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

// All admin routes require JWT with role='admin'
router.get("/stats", requireAdmin, getAdminStats);
router.get("/users", requireAdmin, getUsers);
router.post("/foods", requireAdmin, addFoodItem);
router.delete("/foods/:id", requireAdmin, deleteFoodItem);
router.post("/coupons", requireAdmin, addCoupon);
router.delete("/coupons/:id", requireAdmin, deleteCoupon);

export default router;
