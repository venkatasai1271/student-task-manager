import mongoose from "mongoose";

export async function connectDB() {
  if (process.env.USE_MONGO !== "true") {
    console.log("USE_MONGO=false — using in-memory store (data resets on restart).");
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("USE_MONGO is true but MONGO_URI is not set in .env");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
}
