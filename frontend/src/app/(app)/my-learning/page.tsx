"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, CheckCircle, Calendar, Star, BookOpen } from "lucide-react";

const enrolledCourses = [
  { id: "1", title: "JEE Mains & Advanced Complete Course 2025", instructor: "Dr. Rajesh Kumar", thumbnail: "🔭", category: "JEE", totalLectures: 450, completedLectures: 45, lastWatched: "Kinematics in 1D and 2D", lastAccessedDate: "Today", rating: 4.8, language: "Hindi + English", status: "Ongoing" },
  { id: "2", title: "NEET Biology Master Course", instructor: "Dr. Priya Sharma", thumbnail: "🧬", category: "NEET", totalLectures: 380, completedLectures: 120, lastWatched: "Cell Division — Mitosis", lastAccessedDate: "Yesterday", rating: 4.9, language: "Hindi", status: "Ongoing" },
  { id: "3", title: "Python Programming Zero to Hero", instructor: "Mr. Arjun Dev", thumbnail: "🐍", category: "Coding", totalLectures: 320, completedLectures: 320, lastWatched: "Final Project — Web Scraper", lastAccessedDate: "2 days ago", rating: 4.9, language: "English", status: "Completed" },
];

const tabs = [
  { key: "all", label: "All Batches" },
  { key: "inprogress", label: "In Progress" },
  { key: "completed", label: "Completed" },
];

export default function MyLearningPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = enrolledCourses.filter((c) => {
    const isCompleted = c.completedLectures === c.totalLectures;
    if (activeTab === "completed") return isCompleted;
    if (activeTab === "inprogress") return !isCompleted;
    return true;
  });

  return (
    <div className="p-6 lg:p-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Batches</h1>
          <p className="text-slate-500 text-sm mt-0.5">{enrolledCourses.length} courses enrolled</p>
        </div>
        <Link
          href="/batches"
          className="bg-[#00b96b] hover:bg-[#009957] text-white px-4 py-2.5 rounded-full text-sm font-bold transition-all"
        >
          + Explore More
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Enrolled", value: enrolledCourses.length, color: "text-[#00b96b]" },
          { label: "In Progress", value: enrolledCourses.filter(c => c.completedLectures < c.totalLectures).length, color: "text-orange-500" },
          { label: "Completed", value: enrolledCourses.filter(c => c.completedLectures === c.totalLectures).length, color: "text-blue-600" },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-2xl p-4 text-center">
            <p className={`text-3xl font-extrabold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              activeTab === tab.key
                ? "bg-[#00b96b] text-white shadow"
                : "bg-white border border-slate-200 text-slate-600 hover:border-[#00b96b]/40"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((course) => {
          const progress = Math.round((course.completedLectures / course.totalLectures) * 100);
          const isCompleted = progress === 100;
          return (
            <div
              key={course.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-[#00b96b]/30 transition-all"
            >
              {/* Thumbnail */}
              <div className="relative bg-gradient-to-br from-[#e3f9ee] to-slate-50 h-36 flex items-center justify-center text-6xl">
                {course.thumbnail}
                {isCompleted && (
                  <div className="absolute top-2 right-2 bg-[#00b96b] text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle className="h-2.5 w-2.5" /> Done
                  </div>
                )}
                <span className="absolute top-2 left-2 text-[10px] font-bold text-[#009957] bg-[#e3f9ee] px-2 py-0.5 rounded-full">
                  {course.category}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 mb-1">
                  {course.title}
                </h3>
                <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                  <BookOpen className="h-3 w-3" />
                  <span>{course.instructor}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                    {course.rating}
                  </span>
                  <span>{course.language}</span>
                </div>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                    <span>{course.completedLectures}/{course.totalLectures} lectures</span>
                    <span className="font-bold text-[#00b96b]">{progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full bg-[#00b96b] transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Last Watched */}
                <div className="bg-slate-50 rounded-lg p-2.5 mb-3">
                  <p className="text-[10px] text-slate-400 flex items-center gap-1 mb-0.5">
                    <Calendar className="h-3 w-3" /> {course.lastAccessedDate}
                  </p>
                  <p className="text-xs text-slate-700 font-medium truncate">{course.lastWatched}</p>
                </div>

                <Link
                  href={`/learn/${course.id}`}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isCompleted
                      ? "bg-[#e3f9ee] text-[#009957] hover:bg-green-100"
                      : "bg-[#00b96b] text-white hover:bg-[#009957]"
                  }`}
                >
                  {isCompleted ? (
                    <><CheckCircle className="h-3.5 w-3.5" /> Review Course</>
                  ) : (
                    <><Play className="h-3.5 w-3.5" /> Continue Learning</>
                  )}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">📚</div>
          <p className="font-bold text-slate-900 mb-2">No courses here yet</p>
          <p className="text-slate-500 text-sm mb-6">
            {activeTab === "completed" ? "Complete a course to see it here" : "Enroll in a course to get started"}
          </p>
          <Link href="/batches" className="bg-[#00b96b] hover:bg-[#009957] text-white px-6 py-3 rounded-full font-bold transition-all text-sm">
            Browse Batches
          </Link>
        </div>
      )}
    </div>
  );
}