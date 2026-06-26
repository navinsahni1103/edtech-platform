import Link from "next/link";
import { Star, Users, BookOpen } from "lucide-react";
import { Course } from "@/types";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const discount = course.discountPrice
    ? Math.round(((course.price - course.discountPrice) / course.price) * 100)
    : 0;

  return (
    <Link
      href={`/courses/${course.id}`}
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-blue-100 hover:border-blue-200 transition-all group flex flex-col"
    >
      {/* Thumbnail */}
      <div className="bg-gradient-to-br from-blue-50 to-sky-100 h-44 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform">
        {course.thumbnail}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {course.category}
          </span>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
            {course.level}
          </span>
        </div>

        <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 min-h-[2.5rem] group-hover:text-blue-600 transition-colors">
          {course.title}
        </h3>

        <p className="text-xs text-slate-500">{course.instructor}</p>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            {course.totalLectures} lectures
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {(course.totalStudents / 1000).toFixed(0)}k students
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-bold text-slate-700">{course.rating}</span>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 mt-auto">
          <span className="text-lg font-bold text-slate-900">
            ₹{course.discountPrice ?? course.price}
          </span>
          {course.discountPrice && (
            <span className="text-sm text-slate-400 line-through">₹{course.price}</span>
          )}
          {discount > 0 && (
            <span className="text-xs text-green-600 font-semibold ml-auto">
              {discount}% off
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}