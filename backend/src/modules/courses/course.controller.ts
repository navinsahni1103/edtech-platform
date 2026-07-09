import { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";
import {
  getAllCoursesService,
  getCourseByIdService,
  createCourseService,
  updateCourseService,
  deleteCourseService,
} from "./course.service";
import { AuthRequest } from "../../shared/middleware/authMiddleware";
import { AppError } from "../../shared/middleware/errorHandler";

const createCourseSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  price: z.number().positive("Price must be positive"),
  discountPrice: z.number().positive().optional(),
  category: z.string().min(1, "Category is required"),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  thumbnail: z.string().optional(),
});

// ===== ERROR HELPER =====
const handleError = (error: unknown, next: NextFunction): void => {
  if (error instanceof ZodError) {
    next(new AppError(error.issues[0]?.message || "Validation error", 400));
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

// ===== GET ALL COURSES =====
export const getAllCourses = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { category, search, level } = req.query;
    const courses = await getAllCoursesService(
      category as string,
      search as string,
      level as string
    );
    res.status(200).json({
      success: true,
      count: courses.length,
      data: { courses },
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};

// ===== GET SINGLE COURSE =====
export const getCourseById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params["id"] ?? "");
    if (!id) {
      next(new AppError("Course ID is required", 400));
      return;
    }
    const course = await getCourseByIdService(id);
    res.status(200).json({
      success: true,
      data: { course },
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};

// ===== CREATE COURSE =====
export const createCourse = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const validatedData = createCourseSchema.parse(req.body);
    const course = await createCourseService({
      ...validatedData,
      instructorId: req.user!.id,
    });
    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: { course },
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};

// ===== UPDATE COURSE =====
export const updateCourse = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params["id"] ?? "");
    if (!id) {
      next(new AppError("Course ID is required", 400));
      return;
    }
    const course = await updateCourseService(id, req.body);
    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: { course },
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};

// ===== DELETE COURSE =====
export const deleteCourse = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params["id"] ?? "");
    if (!id) {
      next(new AppError("Course ID is required", 400));
      return;
    }
    const result = await deleteCourseService(id);
    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error: unknown) {
    handleError(error, next);
  }
};