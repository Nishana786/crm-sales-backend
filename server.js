import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import leadRoutes from "./routes/leadRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

/* 🔹 MIDDLEWARES */
app.use(cors());
app.use(express.json());

/* 🔹 ROUTES */
app.use("/api/leads", leadRoutes);
app.use("/api/auth", authRoutes);

/* 🔹 TEST ROUTE */
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

/* 🔹 DB CONNECT */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");

    // 🔥 FIXED HERE
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Error ❌:", err.message);
  });