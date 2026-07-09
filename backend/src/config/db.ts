import { Pool } from "pg";
import mongoose from "mongoose";
import Redis from "ioredis";
import { env } from "./env";

// ===== PostgreSQL =====
export const pgPool = new Pool({
  host: env.PG_HOST,
  port: env.PG_PORT,
  user: env.PG_USER,
  password: env.PG_PASSWORD,
  database: env.PG_DATABASE,
});

export const connectPostgres = async (): Promise<void> => {
  try {
    const client = await pgPool.connect();
    console.log("✅ PostgreSQL connected");
    client.release();
  } catch (error) {
    console.error("❌ PostgreSQL connection failed:", error);
  }
};

// ===== MongoDB =====
export const connectMongoDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
  }
};

// ===== Redis =====
export const redisClient = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  lazyConnect: true,
});

export const connectRedis = async (): Promise<void> => {
  try {
    await redisClient.connect();
    console.log("✅ Redis connected");
  } catch (error) {
    console.error("❌ Redis connection failed:", error);
  }
};

// ===== Connect All =====
export const connectAllDatabases = async (): Promise<void> => {
  await connectPostgres();
  await connectMongoDB();
  await connectRedis();
};