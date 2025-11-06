import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import swapRoutes from "./routes/swapRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (Mongoose 8 +)
try {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
} catch (error) {
  console.error("❌ MongoDB Connection Error:", error.message);
  process.exit(1);
}

// Health check
app.get("/", (req, res) => res.send("🚀 SlotSwapper API running..."));

// Route mounting
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/swaps", swapRoutes);

// Start server
app.listen(PORT, () => console.log(`💻 Server running on http://localhost:${PORT}`));
