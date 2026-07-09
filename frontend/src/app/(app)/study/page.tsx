"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import {
  BookOpen,
  FlaskConical,
  Clock,
  TrendingUp,
  Play,
  ArrowRight,
  Star,
} from "lucide-react";

const quickAccess = [
  { label: "My Batches", desc: "View your enrolled courses", icon: BookOpen, href: "/my-learning", color: "bg-blue-50 text-blue-600" },
  { label: "Recent Learning", desc: "Continue where you left off", icon: Clock, href: "/my-learning", color: "bg-orange-50 text-orange-500" },
  { label: "My Tests", desc: "View your attempted tests", icon: FlaskConical, href: "/my-tests", color: "bg-green-50 text-[#00b96b]" },
  { label: "Progress", desc: "Track your learning journey", icon: TrendingUp, href: "/my-learning", color: "bg-purple-50 text-purple-600" },
];

const recentCourses = [
  { id: "1", title: "JEE Mains & Advanced Complete Course 2025", instructor: "Dr. Rajesh Kumar", progress: 10, thumbnail: "🔭", category: "JEE" },
  { id: "2", title: "NEET Biology Master Course", instructor: "Dr. Priya Sharma", progress: 32, thumbnail: "🧬", category: "NEET" },
  { id: "3", title: "Python Programming Zero to Hero", instructor: "Mr. Arjun Dev", progress: 100, thumbnail: "🐍", category: "Coding" },
];

const featuredBatches = [
  { id: "1", title: "JEE 2025 — Complete Batch", category: "JEE", price: 999, originalPrice: 2999, thumbnail: "🔭", tag: "BESTSELLER", students: "125k" },
  { id: "2", title: "NEET Biology Master", category: "NEET", price: 799, originalPrice: 2499, thumbnail: "🧬", tag: "TOP RATED", students: "98k" },
  { id: "3", title: "UPSC Prelims + Mains", category: "UPSC", price: 1299, originalPrice: 3999, thumbnail: "🏛️", tag: "NEW", students: "75k" },
];

export default function StudyPage() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="p-8 lg:p-10 max-w-5xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-1">
          {user ? `Welcome back, ${user.name.split(" ")[0]}! 👋` : "Welcome to VidyaPath! 👋"}
        </h1>
        <p className="text-slate-500 text-sm">Pick up where you left off</p>
      </div>

      {/* Quick Access */}
      <div className="mb-10">
        <h2 className="text-base font-bold text-slate-700 mb-4 uppercase tracking-wide">My Learning</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {quickAccess.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md hover:border-[#00b96b]/30 transition-all group"
            >
              <div className={`${item.color} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}>
                <item.icon className="h-5 w-5" />
              </div>
              <p className="font-bold text-slate-900 text-sm mb-0.5">{item.label}</p>
              <p className="text-xs text-slate-500">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Continue Learning */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-700 uppercase tracking-wide">Continue Learning</h2>
          <Link href="/my-learning" className="text-xs text-[#00b96b] font-bold flex items-center gap-1">
            View All <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentCourses.map((course) => {
            const isCompleted = course.progress === 100;
            return (
              <Link
                key={course.id}
                href={`/learn/${course.id}`}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-[#00b96b]/30 transition-all group"
              >
                <div className="bg-gradient-to-br from-[#e3f9ee] to-slate-50 h-32 flex items-center justify-center text-5xl relative">
                  {course.thumbnail}
                  <span className="absolute top-2 left-2 text-[10px] font-bold text-[#009957] bg-[#e3f9ee] px-2 py-0.5 rounded-full">
                    {course.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-xs leading-snug line-clamp-2 mb-1">
                    {course.title}
                  </h3>
                  <p className="text-[10px] text-slate-500 mb-3">{course.instructor}</p>
                  <div className="mb-2">
                    <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                      <span>Progress</span>
                      <span className="font-bold text-[#00b96b]">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full bg-[#00b96b]"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    isCompleted
                      ? "bg-[#e3f9ee] text-[#009957]"
                      : "bg-[#00b96b] text-white group-hover:bg-[#009957]"
                  }`}>
                    <Play className="h-3 w-3" />
                    {isCompleted ? "Review" : "Continue"}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Featured Batches */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-700 uppercase tracking-wide">Popular Courses</h2>
          <Link href="/batches" className="text-xs text-[#00b96b] font-bold flex items-center gap-1">
            View All <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredBatches.map((batch) => (
            <Link
              key={batch.id}
              href={`/courses/${batch.id}`}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md hover:border-[#00b96b]/30 transition-all group"
            >
              <div className="relative bg-gradient-to-br from-[#e3f9ee] to-slate-50 h-36 flex items-center justify-center text-6xl">
                {batch.thumbnail}
                <span className="absolute top-2 right-2 text-[10px] font-extrabold text-white bg-[#00b96b] px-2 py-0.5 rounded-full">
                  {batch.tag}
                </span>
              </div>
              <div className="p-4">
                <span className="text-[10px] font-bold text-[#009957] bg-[#e3f9ee] px-2 py-0.5 rounded-full">
                  {batch.category}
                </span>
                <h3 className="font-bold text-slate-900 text-sm mt-2 mb-1 line-clamp-2">
                  {batch.title}
                </h3>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs text-slate-500">{batch.students} students</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold text-slate-900">₹{batch.price}</span>
                    <span className="text-xs text-slate-400 line-through">₹{batch.originalPrice}</span>
                  </div>
                  <span className="text-xs text-[#00b96b] font-bold">
                    {Math.round(((batch.originalPrice - batch.price) / batch.originalPrice) * 100)}% off
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}