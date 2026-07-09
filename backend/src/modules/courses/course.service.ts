import { pgPool } from "../../config/db";
import { AppError } from "../../shared/middleware/errorHandler";

export interface CreateCourseInput {
  title: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  level: string;
  thumbnail?: string;
  instructorId: string;
}

// Get all courses with optional filters
export const getAllCoursesService = async (
  category?: string,
  search?: string,
  level?: string
) => {
  let query = `
    SELECT
      c.id,
      c.title,
      c.description,
      c.price,
      c.discount_price,
      c.category,
      c.level,
      c.thumbnail,
      c.total_lectures,
      c.duration,
      c.rating,
      c.total_students,
      u.name as instructor_name,
      c.created_at
    FROM courses c
    LEFT JOIN users u ON c.instructor_id = u.id
    WHERE 1=1
  `;

  const params: (string | number)[] = [];
  let paramCount = 1;

  if (category && category !== "all") {
    query += ` AND c.category = $${paramCount}`;
    params.push(category);
    paramCount++;
  }

  if (search) {
    query += ` AND (c.title ILIKE $${paramCount} OR u.name ILIKE $${paramCount})`;
    params.push(`%${search}%`);
    paramCount++;
  }

  if (level && level !== "all") {
    query += ` AND c.level = $${paramCount}`;
    params.push(level);
    paramCount++;
  }

  query += " ORDER BY c.total_students DESC";

  const result = await pgPool.query(query, params);
  return result.rows;
};

// Get single course by ID
export const getCourseByIdService = async (id: string) => {
  const result = await pgPool.query(
    `SELECT
      c.*,
      u.name as instructor_name,
      u.email as instructor_email
    FROM courses c
    LEFT JOIN users u ON c.instructor_id = u.id
    WHERE c.id = $1`,
    [id]
  );

  if (result.rows.length === 0) {
    throw new AppError("Course not found", 404);
  }

  return result.rows[0];
};

// Create new course
export const createCourseService = async (input: CreateCourseInput) => {
  const {
    title,
    description,
    price,
    discountPrice,
    category,
    level,
    thumbnail,
    instructorId,
  } = input;

  const result = await pgPool.query(
    `INSERT INTO courses
      (title, description, price, discount_price, category, level, thumbnail, instructor_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [title, description, price, discountPrice, category, level, thumbnail, instructorId]
  );

  return result.rows[0];
};

// Update course
export const updateCourseService = async (
  id: string,
  input: Partial<CreateCourseInput>
) => {
  const existing = await getCourseByIdService(id);
  if (!existing) throw new AppError("Course not found", 404);

  const result = await pgPool.query(
    `UPDATE courses SET
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      price = COALESCE($3, price),
      discount_price = COALESCE($4, discount_price),
      category = COALESCE($5, category),
      level = COALESCE($6, level),
      updated_at = NOW()
    WHERE id = $7
    RETURNING *`,
    [
      input.title,
      input.description,
      input.price,
      input.discountPrice,
      input.category,
      input.level,
      id,
    ]
  );

  return result.rows[0];
};

// Delete course
export const deleteCourseService = async (id: string) => {
  const result = await pgPool.query(
    "DELETE FROM courses WHERE id = $1 RETURNING id",
    [id]
  );

  if (result.rows.length === 0) {
    throw new AppError("Course not found", 404);
  }

  return { message: "Course deleted successfully" };
};