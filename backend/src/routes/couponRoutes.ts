import { Router } from "express";
import { getCoupons, calculateBestCoupon } from "../controllers/couponController.js";

const router = Router();

router.get("/", getCoupons);
router.post("/calculate-best", calculateBestCoupon);

export default router;
