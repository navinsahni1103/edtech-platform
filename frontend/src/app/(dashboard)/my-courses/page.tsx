"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  Play,
  CheckCircle,
  Calendar,
  Star,
} from "lucide-react";

const enrolledCourses = [
  {
    id: "1",
    title: "JEE Mains & Advanced Complete Course 2025",
    instructor: "Dr. Rajesh Kumar",
    thumbnail: "🔭",
    category: "JEE",
    totalLectures: 450,
    completedLectures: 45,
    lastWatched: "Kinematics in 1D and 2D",
    lastAccessedDate: "Today",
    rating: 4.8,
  },
  {
    id: "2",
    title: "NEET Biology Master Course",
    instructor: "Dr. Priya Sharma",
    thumbnail: "🧬",
    category: "NEET",
    totalLectures: 380,
    completedLectures: 120,
    lastWatched: "Cell Division — Mitosis",
    lastAccessedDate: "Yesterday",
    rating: 4.9,
  },
  {
    id: "3",
    title: "Python Programming Zero to Hero",
    instructor: "Mr. Arjun Dev",
    thumbnail: "🐍",
    category: "Programming",
    totalLectures: 320,
    completedLectures: 320,
    lastWatched: "Final Project — Web Scraper",
    lastAccessedDate: "2 days ago",
    rating: 4.9,
  },
];

const stats = [
  { label: "Courses Enrolled", value: "3", icon: BookOpen },
  { label: "Hours Learned", value: "48", icon: Clock },
  { label: "Completed", value: "1", icon: Award },
  { label: "Avg Progress", value: "52%", icon: TrendingUp },
];

export default function MyCoursesPage() {
  const [activeTab, setActiveTab] = useState<"all" | "inprogress" | "completed">("all");

  const filteredCourses = enrolledCourses.filter((course) => {
    const isCompleted = course.completedLectures === course.totalLectures;
    if (activeTab === "completed") return isCompleted;
    if (activeTab === "inprogress") return !isCompleted;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="bg-slate-900 py-10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-white mb-1 tracking-tight">
                My Learning Dashboard
              </h1>
              <p className="text-slate-400">Track your progress and continue learning</p>
            </div>
            <Link
              href="/courses"
              className="hidden md:flex items-center gap-2 bg-[#00b96b] hover:bg-[#009957] text-white px-5 py-2.5 rounded-full font-bold transition-all text-sm"
            >
              <BookOpen className="h-4 w-4" /> Browse More Courses
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4"
            >
              <div className="bg-[#e3f9ee] text-[#00b96b] p-3 rounded-xl">
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-slate-900">{stat.value}</p>
                <p className="text-slate-500 text-xs">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 bg-white border border-slate-200 rounded-full p-1 w-fit">
          {[
            { key: "all", label: "All Courses" },
            { key: "inprogress", label: "In Progress" },
            { key: "completed", label: "Completed" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                activeTab === tab.key
                  ? "bg-[#00b96b] text-white shadow"
                  : "text-slate-600 hover:text-[#00b96b]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const progress = Math.round(
              (course.completedLectures / course.totalLectures) * 100
            );
            const isCompleted = progress === 100;

            return (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:shadow-slate-100 hover:border-[#00b96b]/40 transition-all"
              >
                <div className="bg-gradient-to-br from-[#e3f9ee] to-slate-50 h-36 flex items-center justify-center text-6xl relative">
                  {course.thumbnail}
                  {isCompleted && (
                    <div className="absolute top-3 right-3 bg-[#00b96b] text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" /> Done
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <span className="text-xs font-bold text-[#009957] bg-[#e3f9ee] px-2 py-1 rounded-full">
                    {course.category}
                  </span>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug mt-2 mb-1 line-clamp-2">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-500 mb-3">{course.instructor}</p>

                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>{course.completedLectures} of {course.totalLectures} lectures</span>
                      <span className="font-bold text-[#00b96b]">{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all bg-[#00b96b]"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-2.5 mb-4">
                    <p className="text-xs text-slate-400 mb-0.5 flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> Last watched • {course.lastAccessedDate}
                    </p>
                    <p className="text-xs text-slate-700 font-medium truncate">
                      {course.lastWatched}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-semibold text-slate-700">{course.rating}</span>
                    </div>
                    <Link
                      href={`/learn/${course.id}`}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        isCompleted
                          ? "bg-[#e3f9ee] text-[#009957] hover:bg-green-100"
                          : "bg-[#00b96b] text-white hover:bg-[#009957]"
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle className="h-3 w-3" /> Review
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" /> Continue
                        </>
                      )}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No courses here yet</h3>
            <p className="text-slate-500 mb-6">
              {activeTab === "completed"
                ? "You haven't completed any courses yet. Keep going!"
                : "Start learning to see your progress here"}
            </p>
            <Link
              href="/courses"
              className="bg-[#00b96b] hover:bg-[#009957] text-white px-6 py-3 rounded-full font-bold transition-all inline-flex items-center gap-2"
            >
              <BookOpen className="h-4 w-4" /> Browse Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}