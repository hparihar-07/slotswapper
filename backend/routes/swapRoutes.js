import express from "express";
import {
  requestSwap,
  respondToSwap,
  getSwappableSlots,
  getSwapRequests
} from "../controllers/swapController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all swap-related routes
router.use(protect);

// Get all available swappable slots
router.get("/swappable-slots", getSwappableSlots);

// Create a swap request
router.post("/request", requestSwap);

// Respond to a swap (accept/reject)
router.post("/response/:id", respondToSwap);

// View swap history
router.get("/requests", getSwapRequests);

export default router;
