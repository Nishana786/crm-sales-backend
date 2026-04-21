import express from "express";
import { login, createUser } from "../controllers/authController.js";
import User from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* 🔐 LOGIN */
router.post("/login", login);

/* 🔥 CREATE AGENT */
router.post("/create-user", protect, createUser);

/* 🔥 GET USERS (AGENTS) */
router.get("/users", protect, async (req, res) => {
  try {
    const users = await User.find().select("_id name email role");

    res.json({
      success: true,
      data: users,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;