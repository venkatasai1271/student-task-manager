import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import taskRoutes from "./routes/tasks.js";
import authRoutes from "./routes/auth.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", storage: process.env.USE_MONGO === "true" ? "mongodb" : "in-memory" });
});

app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

// 404 for unmatched API routes
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found" });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  });
