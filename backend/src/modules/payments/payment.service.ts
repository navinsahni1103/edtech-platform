import Razorpay from "razorpay";
import crypto from "crypto";
import { pgPool } from "../../config/db";
import { AppError } from "../../shared/middleware/errorHandler";

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

// Create Razorpay Order
export const createOrderService = async (
  courseId: string,
  userId: string
) => {
  // Get course details
  const courseResult = await pgPool.query(
    "SELECT id, title, discount_price, price FROM courses WHERE id = $1",
    [courseId]
  );

  if (courseResult.rows.length === 0) {
    throw new AppError("Course not found", 404);
  }

  const course = courseResult.rows[0];

  // Check if already enrolled
  const enrollmentResult = await pgPool.query(
    "SELECT id FROM enrollments WHERE user_id = $1 AND course_id = $2",
    [userId, courseId]
  );

  if (enrollmentResult.rows.length > 0) {
    throw new AppError("You are already enrolled in this course", 400);
  }

  // Amount in paise (multiply by 100)
  const amount = Math.round(
    (course.discount_price || course.price) * 100
  );

  // Create Razorpay order
  const order = await razorpay.orders.create({
    amount,
    currency: "INR",
    receipt: `receipt_${courseId}_${userId}_${Date.now()}`,
    notes: {
      courseId,
      userId,
      courseTitle: course.title,
    },
  });

  // Save order to database
  await pgPool.query(
    `INSERT INTO payments
      (user_id, course_id, razorpay_order_id, amount, status)
     VALUES ($1, $2, $3, $4, 'pending')`,
    [userId, courseId, order.id, amount / 100]
  );

  return {
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    courseTitle: course.title,
  };
};

// Verify Payment and Enroll Student
export const verifyPaymentService = async (
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string,
  courseId: string,
  userId: string
) => {
  // Verify signature
  const body = razorpayOrderId + "|" + razorpayPaymentId;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpaySignature) {
    throw new AppError("Payment verification failed. Invalid signature.", 400);
  }

  // Update payment status
  await pgPool.query(
    `UPDATE payments SET
      razorpay_payment_id = $1,
      status = 'completed'
     WHERE razorpay_order_id = $2`,
    [razorpayPaymentId, razorpayOrderId]
  );

  // Enroll student in course
  await pgPool.query(
    `INSERT INTO enrollments (user_id, course_id, payment_id, amount_paid)
     VALUES ($1, $2, $3,
       (SELECT amount FROM payments WHERE razorpay_order_id = $4)
     )
     ON CONFLICT (user_id, course_id) DO NOTHING`,
    [userId, courseId, razorpayPaymentId, razorpayOrderId]
  );

  return {
    success: true,
    message: "Payment verified and enrollment successful!",
  };
};

// Get User Payments
export const getUserPaymentsService = async (userId: string) => {
  const result = await pgPool.query(
    `SELECT
      p.*,
      c.title as course_title,
      c.thumbnail
     FROM payments p
     LEFT JOIN courses c ON p.course_id = c.id
     WHERE p.user_id = $1
     ORDER BY p.created_at DESC`,
    [userId]
  );
  return result.rows;
};