import { Router } from "express";
import {
  createOrder,
  verifyPayment,
  getUserPayments,
} from "./payment.controller";
import { protect } from "../../shared/middleware/authMiddleware";

const router = Router();

// All payment routes are protected
router.post("/create-order", protect, createOrder);
router.post("/verify", protect, verifyPayment);
router.get("/my-payments", protect, getUserPayments);

export default router;