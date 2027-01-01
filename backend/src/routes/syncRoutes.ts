import { Router } from "express";
import { getPlatformIntel, triggerPlatformSync } from "../controllers/syncController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/intel", getPlatformIntel);
router.post("/trigger", requireAdmin, triggerPlatformSync);

export default router;
