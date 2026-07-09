import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pgPool } from "../../config/db";
import { env } from "../../config/env";
import { AppError } from "../../shared/middleware/errorHandler";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: "student" | "instructor";
}

export interface LoginInput {
  email: string;
  password: string;
}

// Generate JWT Token
const generateToken = (id: string, email: string, role: string): string => {
  return jwt.sign({ id, email, role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  } as jwt.SignOptions);
};

// Register new user
export const registerUser = async (input: RegisterInput) => {
  const { name, email, password, role } = input;

  // Check if user already exists
  const existingUser = await pgPool.query(
    "SELECT id FROM users WHERE email = $1",
    [email]
  );

  if (existingUser.rows.length > 0) {
    throw new AppError("User with this email already exists", 400);
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create user
  const result = await pgPool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at`,
    [name, email, hashedPassword, role]
  );

  const user = result.rows[0];
  const token = generateToken(user.id, user.email, user.role);

  return { user, token };
};

// Login user
export const loginUser = async (input: LoginInput) => {
  const { email, password } = input;

  // Find user
  const result = await pgPool.query(
    "SELECT id, name, email, password, role FROM users WHERE email = $1",
    [email]
  );

  if (result.rows.length === 0) {
    throw new AppError("Invalid email or password", 401);
  }

  const user = result.rows[0];

  // Check password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;
  const token = generateToken(user.id, user.email, user.role);

  return { user: userWithoutPassword, token };
};

// Get user profile
export const getUserProfile = async (userId: string) => {
  const result = await pgPool.query(
    `SELECT id, name, email, role, avatar, created_at
     FROM users WHERE id = $1`,
    [userId]
  );

  if (result.rows.length === 0) {
    throw new AppError("User not found", 404);
  }

  return result.rows[0];
};