import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import authRoutes from "./routes/auth.js";
import jobRoutes from "./routes/jobs.js";
import aiRoutes from "./routes/ai.js"; // ✅ ONLY ONCE

const app = express();

// ---------------- MIDDLEWARE ----------------
app.use(cors());
app.use(express.json());

// ---------------- ROUTES ----------------
app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);
app.use("/ai", aiRoutes); // ✅ ONLY ONCE

// ---------------- TEST ----------------
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// ---------------- START ----------------
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});