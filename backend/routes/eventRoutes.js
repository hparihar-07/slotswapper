import express from "express";
import {
  createEvent,
  getMyEvents,
  updateEvent,
  deleteEvent,
  toggleSwappable
} from "../controllers/eventController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all event routes
router.use(protect);

// CRUD operations
router.get("/", getMyEvents);
router.post("/", createEvent);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);

// Toggle swappable status
router.patch("/:id/toggle-swappable", toggleSwappable);

export default router;
