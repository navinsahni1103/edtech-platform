import { Router } from "express";
import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from "./course.controller";
import { protect, restrictTo } from "../../shared/middleware/authMiddleware";

const router = Router();

// Public routes
router.get("/", getAllCourses);
router.get("/:id", getCourseById);

// Protected routes
router.post("/", protect, restrictTo("instructor", "admin"), createCourse);
router.put("/:id", protect, restrictTo("instructor", "admin"), updateCourse);
router.delete("/:id", protect, restrictTo("admin"), deleteCourse);

export default router;