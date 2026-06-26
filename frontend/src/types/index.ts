export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor" | "admin";
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  price: number;
  discountPrice?: number;
  instructor: string;
  category: string;
  rating: number;
  totalStudents: number;
  totalLectures: number;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  language?: string;
  lastUpdated?: string;
}

export interface CartItem {
  id: string;
  title: string;
  thumbnail: string;
  price: number;
  discountPrice?: number;
  instructor: string;
}

export interface Lecture {
  id: number;
  title: string;
  duration: string;
  isCompleted: boolean;
  isFree: boolean;
}

export interface CurriculumSection {
  id: number;
  title: string;
  lectures: Lecture[];
}