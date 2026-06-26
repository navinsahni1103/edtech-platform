"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Star, Users, BookOpen } from "lucide-react";

const allCourses = [
  {
    id: "1",
    title: "JEE Mains & Advanced Complete Course 2025",
    instructor: "Dr. Rajesh Kumar",
    rating: 4.8,
    students: 125000,
    price: 2999,
    discountPrice: 999,
    thumbnail: "🔭",
    category: "JEE",
    lectures: 450,
    duration: "120 hrs",
    level: "Advanced",
  },
  {
    id: "2",
    title: "NEET Biology Master Course",
    instructor: "Dr. Priya Sharma",
    rating: 4.9,
    students: 98000,
    price: 2499,
    discountPrice: 799,
    thumbnail: "🧬",
    category: "NEET",
    lectures: 380,
    duration: "95 hrs",
    level: "Intermediate",
  },
  {
    id: "3",
    title: "UPSC Prelims + Mains Complete Batch",
    instructor: "Prof. Amit Singh",
    rating: 4.7,
    students: 75000,
    price: 3999,
    discountPrice: 1299,
    thumbnail: "🏛️",
    category: "UPSC",
    lectures: 600,
    duration: "200 hrs",
    level: "Advanced",
  },
  {
    id: "4",
    title: "Class 12 Physics — Board + JEE",
    instructor: "Dr. Vikram Nair",
    rating: 4.8,
    students: 200000,
    price: 1999,
    discountPrice: 599,
    thumbnail: "⚡",
    category: "Class 12",
    lectures: 280,
    duration: "80 hrs",
    level: "Intermediate",
  },
  {
    id: "5",
    title: "Class 11 Mathematics Complete Course",
    instructor: "Prof. Sunita Rao",
    rating: 4.7,
    students: 150000,
    price: 1799,
    discountPrice: 499,
    thumbnail: "📐",
    category: "Class 11",
    lectures: 240,
    duration: "70 hrs",
    level: "Beginner",
  },
  {
    id: "6",
    title: "Python Programming Zero to Hero",
    instructor: "Mr. Arjun Dev",
    rating: 4.9,
    students: 80000,
    price: 2999,
    discountPrice: 899,
    thumbnail: "🐍",
    category: "Programming",
    lectures: 320,
    duration: "85 hrs",
    level: "Beginner",
  },
  {
    id: "7",
    title: "NEET Chemistry Complete Batch",
    instructor: "Dr. Meena Iyer",
    rating: 4.8,
    students: 90000,
    price: 2299,
    discountPrice: 699,
    thumbnail: "⚗️",
    category: "NEET",
    lectures: 350,
    duration: "90 hrs",
    level: "Intermediate",
  },
  {
    id: "8",
    title: "Class 10 Science + Maths Board Prep",
    instructor: "Ms. Kavya Reddy",
    rating: 4.6,
    students: 220000,
    price: 1499,
    discountPrice: 399,
    thumbnail: "🔬",
    category: "Class 10",
    lectures: 200,
    duration: "60 hrs",
    level: "Beginner",
  },
];

const categories = [
  "All",
  "JEE",
  "NEET",
  "UPSC",
  "Class 12",
  "Class 11",
  "Class 10",
  "Programming",
];

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [sortBy, setSortBy] = useState("popular");

  // Filter courses
  const filteredCourses = allCourses
    .filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "All Levels" || course.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    })
    .sort((a, b) => {
      if (sortBy === "popular") return b.students - a.students;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price-low") return a.discountPrice - b.discountPrice;
      if (sortBy === "price-high") return b.discountPrice - a.discountPrice;
      return 0;
    });

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="bg-blue-600 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-3">
            All Courses
          </h1>
          <p className="text-blue-100 text-lg mb-8">
            {allCourses.length} courses available across all categories
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, instructors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300 text-lg"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-20">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="h-5 w-5 text-blue-600" />
                <h3 className="font-bold text-slate-900">Filters</h3>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-700 mb-3 text-sm uppercase tracking-wide">
                  Category
                </h4>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedCategory === cat
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-700 mb-3 text-sm uppercase tracking-wide">
                  Level
                </h4>
                <div className="flex flex-col gap-2">
                  {levels.map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedLevel === level
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedLevel("All Levels");
                  setSearchQuery("");
                }}
                className="w-full border-2 border-slate-200 hover:border-blue-300 text-slate-600 hover:text-blue-600 py-2 rounded-xl text-sm font-semibold transition-all"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Courses Grid */}
          <div className="flex-1">

            {/* Sort + Count Bar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-600 font-medium">
                Showing{" "}
                <span className="text-blue-600 font-bold">
                  {filteredCourses.length}
                </span>{" "}
                courses
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-slate-200 rounded-xl px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {/* No Results */}
            {filteredCourses.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  No courses found
                </h3>
                <p className="text-slate-500">
                  Try adjusting your search or filters
                </p>
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.id}`}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-blue-100 hover:border-blue-200 transition-all group"
                >
                  {/* Thumbnail */}
                  <div className="bg-gradient-to-br from-blue-50 to-sky-100 h-44 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform">
                    {course.thumbnail}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                        {course.category}
                      </span>
                      <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                        {course.level}
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
                      {course.title}
                    </h3>

                    <p className="text-xs text-slate-500">{course.instructor}</p>

                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        {course.lectures} lectures
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {(course.students / 1000).toFixed(0)}k students
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-bold text-slate-700">
                        {course.rating}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <span className="text-lg font-bold text-slate-900">
                        ₹{course.discountPrice}
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        ₹{course.price}
                      </span>
                      <span className="text-xs text-green-600 font-semibold ml-auto">
                        {Math.round(
                          ((course.price - course.discountPrice) /
                            course.price) *
                            100
                        )}
                        % off
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}