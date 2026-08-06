import mongoose from "mongoose";

const MONGO_URL = process.env.MONGO_URL;
const MONGODB_DB = process.env.MONGODB_DB || "nextjsauth";

if (!MONGO_URL) {
  throw new Error("Missing MONGO_URL environment variable");
}

export async function connect() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  try {
    const connection = await mongoose.connect(MONGO_URL!, {
      dbName: MONGODB_DB,
    });
    console.log("✅ MongoDB connected successfully");
    return connection;
  } catch (error) {
    console.log("❌ Error connecting to MongoDB:", error);
    throw error;
  }
};
