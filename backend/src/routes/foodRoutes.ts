import { Router } from "express";
import { getFoods, getFoodById, getMetadata } from "../controllers/foodController.js";

const router = Router();

router.get("/", getFoods);
router.get("/meta", getMetadata);
router.get("/:id", getFoodById);

export default router;
