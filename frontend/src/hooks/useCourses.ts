import { useState, useMemo } from "react";
import { Course } from "@/types";

export function useCourses(courses: Course[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [sortBy, setSortBy] = useState("popular");

  const filteredCourses = useMemo(() => {
    return courses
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
        if (sortBy === "popular") return b.totalStudents - a.totalStudents;
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "price-low") return (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price);
        if (sortBy === "price-high") return (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price);
        return 0;
      });
  }, [courses, searchQuery, selectedCategory, selectedLevel, sortBy]);

  return {
    filteredCourses,
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    selectedLevel, setSelectedLevel,
    sortBy, setSortBy,
  };
}