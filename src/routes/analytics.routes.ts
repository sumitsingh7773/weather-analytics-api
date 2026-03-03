import { Router } from "express";
import { analyzeCities, getCityAnalytics } from "../controllers/analytics.controller";

const router = Router();

router.post("/cities", analyzeCities);
router.get("/city/:name", getCityAnalytics);

export default router;