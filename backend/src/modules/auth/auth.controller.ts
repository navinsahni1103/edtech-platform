import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { z } from "zod";
import {
  registerUser,
  loginUser,
  getUserProfile,
} from "./auth.service";
import { AuthRequest } from "../../shared/middleware/authMiddleware";
import { AppError } from "../../shared/middleware/errorHandler";

// Validation schemas
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "instructor"]).default("student"),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

// Helper to handle errors
const handleError = (error: unknown, next: NextFunction): void => {
  if (error instanceof ZodError) {
    const message = error.issues[0]?.message || "Validation error";
    next(new AppError(message, 400));
    return;
  }
  if (error instanceof AppError) {
    next(error);
    return;
  }
  if (error instanceof Error) {
    next(new AppError(error.message, 500));
    return;
  }
  next(new AppError("Something went wrong", 500));
};

// ===== REGISTER =====
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const { user, token } = await registerUser(validatedData);
    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: { user, token },
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};

// ===== LOGIN =====
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const { user, token } = await loginUser(validatedData);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { user, token },
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};

// ===== GET PROFILE =====
export const getMe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const user = await getUserProfile(req.user!.id);
    res.status(200).json({
      success: true,
      data: { user },
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};

// ===== LOGOUT =====
export const logout = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};