"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Play,
  CheckCircle,
  Lock,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Clock,
  Award,
  Menu,
  X,
} from "lucide-react";

const courseContent = {
  title: "JEE Mains & Advanced Complete Course 2025",
  instructor: "Dr. Rajesh Kumar",
  totalLectures: 450,
  completedLectures: 12,
  curriculum: [
    {
      id: 1,
      title: "Physics — Mechanics",
      lectures: [
        { id: 1, title: "Introduction to Kinematics", duration: "18:30", isCompleted: true, isFree: true },
        { id: 2, title: "Motion in 1D — Concepts", duration: "24:15", isCompleted: true, isFree: true },
        { id: 3, title: "Motion in 2D — Projectile", duration: "31:45", isCompleted: false, isFree: false },
        { id: 4, title: "Newton's First Law", duration: "22:10", isCompleted: false, isFree: false },
        { id: 5, title: "Newton's Second Law", duration: "28:00", isCompleted: false, isFree: false },
      ],
    },
    {
      id: 2,
      title: "Physics — Waves",
      lectures: [
        { id: 6, title: "Simple Harmonic Motion", duration: "35:20", isCompleted: false, isFree: false },
        { id: 7, title: "Wave Motion Basics", duration: "29:45", isCompleted: false, isFree: false },
        { id: 8, title: "Sound Waves", duration: "26:30", isCompleted: false, isFree: false },
      ],
    },
    {
      id: 3,
      title: "Chemistry — Physical",
      lectures: [
        { id: 9, title: "Atomic Structure", duration: "33:15", isCompleted: false, isFree: false },
        { id: 10, title: "Chemical Bonding", duration: "41:00", isCompleted: false, isFree: false },
      ],
    },
    {
      id: 4,
      title: "Mathematics — Calculus",
      lectures: [
        { id: 11, title: "Limits — Introduction", duration: "27:40", isCompleted: false, isFree: false },
        { id: 12, title: "Continuity", duration: "23:55", isCompleted: false, isFree: false },
      ],
    },
  ],
};

export default function VideoPlayerPage() {
  const [activeLecture, setActiveLecture] = useState(
    courseContent.curriculum[0].lectures[0]
  );
  const [expandedSection, setExpandedSection] = useState<number | null>(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const progress = Math.round(
    (courseContent.completedLectures / courseContent.totalLectures) * 100
  );

  return (
    <div className="h-screen bg-slate-900 flex flex-col overflow-hidden">

      {/* Top Bar */}
      <div className="bg-slate-800 border-b border-slate-700 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <BookOpen className="h-4 w-4 text-white" />
            </div>
            <span className="text-white font-bold hidden sm:block">
              Vidya<span className="text-blue-400">Path</span>
            </span>
          </Link>
          <span className="text-slate-400 hidden md:block">|</span>
          <span className="text-slate-300 text-sm hidden md:block truncate max-w-xs">
            {courseContent.title}
          </span>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-32 bg-slate-700 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-slate-400 text-xs">{progress}% done</span>
          </div>
          <Link
            href="/dashboard/my-courses"
            className="text-slate-400 hover:text-white text-sm transition-colors"
          >
            My Courses
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">

        {/* Video Area */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* Video Player */}
          <div className="bg-black flex-shrink-0" style={{ aspectRatio: "16/9", maxHeight: "60vh" }}>
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-blue-700 transition-colors">
                  <Play className="h-10 w-10 text-white ml-1" />
                </div>
                <p className="text-white font-semibold text-lg">
                  {activeLecture.title}
                </p>
                <p className="text-slate-400 text-sm mt-1">
                  Duration: {activeLecture.duration}
                </p>
                <p className="text-slate-500 text-xs mt-2">
                  Video player will load here (HLS streaming)
                </p>
              </div>
            </div>
          </div>

          {/* Lecture Info */}
          <div className="bg-slate-800 p-5 flex-1 overflow-y-auto">
            <h2 className="text-white font-bold text-xl mb-2">
              {activeLecture.title}
            </h2>
            <div className="flex items-center gap-4 text-slate-400 text-sm mb-4">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {activeLecture.duration}
              </span>
              <span className="flex items-center gap-1">
                <Award className="h-4 w-4" />
                {courseContent.instructor}
              </span>
              {activeLecture.isCompleted && (
                <span className="flex items-center gap-1 text-green-400">
                  <CheckCircle className="h-4 w-4" />
                  Completed
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Mark as Complete
              </button>
              <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                📝 Notes
              </button>
              <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                ❓ Ask Doubt
              </button>
              <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                📄 Resources
              </button>
            </div>
          </div>
        </div>

        {/* Curriculum Sidebar */}
        <div className={`
          ${sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
          fixed lg:relative right-0 top-0 h-full
          w-80 bg-slate-800 border-l border-slate-700
          flex flex-col transition-transform duration-300 z-50
          lg:flex-shrink-0
        `}>
          {/* Sidebar Header */}
          <div className="p-4 border-b border-slate-700 flex-shrink-0">
            <h3 className="text-white font-bold mb-2">Course Content</h3>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-slate-700 rounded-full h-1.5">
                <div
                  className="bg-blue-500 h-1.5 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-slate-400 text-xs">
                {courseContent.completedLectures}/{courseContent.totalLectures}
              </span>
            </div>
          </div>

          {/* Sections */}
          <div className="flex-1 overflow-y-auto">
            {courseContent.curriculum.map((section) => (
              <div key={section.id} className="border-b border-slate-700">
                {/* Section Header */}
                <button
                  onClick={() =>
                    setExpandedSection(
                      expandedSection === section.id ? null : section.id
                    )
                  }
                  className="w-full flex items-center justify-between p-4 hover:bg-slate-700 transition-colors text-left"
                >
                  <span className="text-slate-200 font-medium text-sm">
                    {section.title}
                  </span>
                  {expandedSection === section.id ? (
                    <ChevronUp className="h-4 w-4 text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400 flex-shrink-0" />
                  )}
                </button>

                {/* Lectures */}
                {expandedSection === section.id && (
                  <div>
                    {section.lectures.map((lecture) => (
                      <button
                        key={lecture.id}
                        onClick={() => {
                          setActiveLecture(lecture);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-700 transition-colors text-left ${
                          activeLecture.id === lecture.id
                            ? "bg-blue-900 border-r-2 border-blue-500"
                            : ""
                        }`}
                      >
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          {lecture.isCompleted ? (
                            <CheckCircle className="h-4 w-4 text-green-400" />
                          ) : !lecture.isFree ? (
                            <Lock className="h-4 w-4 text-slate-500" />
                          ) : (
                            <Play className="h-4 w-4 text-blue-400" />
                          )}
                        </div>

                        {/* Title */}
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-medium truncate ${
                            activeLecture.id === lecture.id
                              ? "text-blue-300"
                              : lecture.isCompleted
                              ? "text-green-400"
                              : "text-slate-300"
                          }`}>
                            {lecture.title}
                          </p>
                          <p className="text-slate-500 text-xs mt-0.5">
                            {lecture.duration}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}