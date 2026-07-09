import dotenv from "dotenv";
dotenv.config();

export const env = {
  // Server
  PORT: process.env.PORT || "5000",
  NODE_ENV: process.env.NODE_ENV || "development",

  // PostgreSQL
  PG_HOST: process.env.PG_HOST || "localhost",
  PG_PORT: parseInt(process.env.PG_PORT || "5432"),
  PG_USER: process.env.PG_USER || "postgres",
  PG_PASSWORD: process.env.PG_PASSWORD || "postgres123",
  PG_DATABASE: process.env.PG_DATABASE || "vidyapath",

  // MongoDB
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/vidyapath",

  // Redis
  REDIS_HOST: process.env.REDIS_HOST || "localhost",
  REDIS_PORT: parseInt(process.env.REDIS_PORT || "6379"),

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || "vidyapath_secret",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",

  // Frontend
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:3000",
};