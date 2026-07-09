import { Response, NextFunction } from "express";
import {
  createOrderService,
  verifyPaymentService,
  getUserPaymentsService,
} from "./payment.service";
import { AuthRequest } from "../../shared/middleware/authMiddleware";
import { AppError } from "../../shared/middleware/errorHandler";

// Create Razorpay Order
export const createOrder = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { courseId } = req.body;
    if (!courseId) {
      next(new AppError("Course ID is required", 400));
      return;
    }
    const order = await createOrderService(
      String(courseId),
      req.user!.id
    );
    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      next(error);
      return;
    }
    if (error instanceof Error) {
      next(new AppError(error.message, 500));
      return;
    }
    next(new AppError("Something went wrong", 500));
  }
};

// Verify Payment
export const verifyPayment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      courseId,
    } = req.body;

    if (
      !razorpayOrderId ||
      !razorpayPaymentId ||
      !razorpaySignature ||
      !courseId
    ) {
      next(new AppError("All payment details are required", 400));
      return;
    }

    const result = await verifyPaymentService(
      String(razorpayOrderId),
      String(razorpayPaymentId),
      String(razorpaySignature),
      String(courseId),
      req.user!.id
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      next(error);
      return;
    }
    if (error instanceof Error) {
      next(new AppError(error.message, 500));
      return;
    }
    next(new AppError("Something went wrong", 500));
  }
};

// Get User Payments
export const getUserPayments = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const payments = await getUserPaymentsService(req.user!.id);
    res.status(200).json({
      success: true,
      data: { payments },
    });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      next(error);
      return;
    }
    next(new AppError("Something went wrong", 500));
  }
};