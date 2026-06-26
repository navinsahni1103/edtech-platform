"use client";

import { useState } from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import toast from "react-hot-toast";
import {
  Star,
  Users,
  BookOpen,
  Clock,
  Play,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Award,
  ShoppingCart,
  Zap,
} from "lucide-react";

// Mock course data — will come from API later
const courseData = {
  id: "1",
  title: "JEE Mains & Advanced Complete Course 2025",
  description:
    "The most comprehensive JEE preparation course taught by IIT alumni. This course covers the entire JEE syllabus with 450+ video lectures, practice problems, mock tests and live doubt sessions.",
  instructor: "Dr. Rajesh Kumar",
  instructorBio: "IIT Delhi Alumni | 15 years teaching experience | 50,000+ students mentored",
  instructorAvatar: "👨‍🏫",
  rating: 4.8,
  totalRatings: 12500,
  students: 125000,
  price: 2999,
  discountPrice: 999,
  thumbnail: "🔭",
  category: "JEE",
  lectures: 450,
  duration: "120 hrs",
  level: "Advanced",
  language: "Hindi + English",
  lastUpdated: "December 2024",
  highlights: [
    "450+ HD video lectures",
    "Live doubt solving sessions",
    "Chapter-wise practice problems",
    "10 full mock tests",
    "Study material PDF downloads",
    "Valid for 2 years",
    "Mobile + Desktop access",
    "Certificate of completion",
  ],
  curriculum: [
    {
      id: 1,
      title: "Physics — Mechanics",
      lectures: 45,
      duration: "12 hrs",
      topics: [
        "Kinematics in 1D and 2D",
        "Newton's Laws of Motion",
        "Work, Energy and Power",
        "Rotational Motion",
        "Gravitation",
      ],
    },
    {
      id: 2,
      title: "Physics — Waves & Thermodynamics",
      lectures: 38,
      duration: "10 hrs",
      topics: [
        "Simple Harmonic Motion",
        "Wave Motion",
        "Sound Waves",
        "Thermodynamics Laws",
        "Kinetic Theory of Gases",
      ],
    },
    {
      id: 3,
      title: "Chemistry — Physical Chemistry",
      lectures: 52,
      duration: "14 hrs",
      topics: [
        "Atomic Structure",
        "Chemical Bonding",
        "States of Matter",
        "Thermodynamics",
        "Equilibrium",
      ],
    },
    {
      id: 4,
      title: "Mathematics — Calculus",
      lectures: 60,
      duration: "16 hrs",
      topics: [
        "Limits and Continuity",
        "Differentiation",
        "Applications of Derivatives",
        "Integration",
        "Differential Equations",
      ],
    },
  ],
};

export default function CourseDetailPage() {
  const [expandedSection, setExpandedSection] = useState<number | null>(1);
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: courseData.id,
        title: courseData.title,
        thumbnail: courseData.thumbnail,
        price: courseData.price,
        discountPrice: courseData.discountPrice,
        instructor: courseData.instructor,
      })
    );
    toast.success("Course added to cart!");
  };

  const discount = Math.round(
    ((courseData.price - courseData.discountPrice) / courseData.price) * 100
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Banner */}
      <div className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left — Course Info */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-blue-400 bg-blue-900 px-3 py-1 rounded-full">
                  {courseData.category}
                </span>
                <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full">
                  {courseData.level}
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                {courseData.title}
              </h1>

              <p className="text-slate-300 text-lg leading-relaxed">
                {courseData.description}
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-yellow-400 font-bold">{courseData.rating}</span>
                  <span className="text-slate-400">({courseData.totalRatings.toLocaleString()} ratings)</span>
                </div>
                <div className="flex items-center gap-1 text-slate-300">
                  <Users className="h-4 w-4" />
                  <span>{courseData.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-1 text-slate-300">
                  <BookOpen className="h-4 w-4" />
                  <span>{courseData.lectures} lectures</span>
                </div>
                <div className="flex items-center gap-1 text-slate-300">
                  <Clock className="h-4 w-4" />
                  <span>{courseData.duration}</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-xl">
                  {courseData.instructorAvatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {courseData.instructor}
                  </p>
                  <p className="text-slate-400 text-xs">
                    {courseData.instructorBio}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span>🌐 {courseData.language}</span>
                <span>📅 Updated {courseData.lastUpdated}</span>
              </div>
            </div>

            {/* Right — Purchase Card (Desktop) */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-2xl shadow-2xl p-6 sticky top-20">
                {/* Thumbnail */}
                <div className="bg-gradient-to-br from-blue-50 to-sky-100 rounded-xl h-40 flex items-center justify-center text-7xl mb-5">
                  {courseData.thumbnail}
                </div>

                {/* Price */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-bold text-slate-900">
                    ₹{courseData.discountPrice}
                  </span>
                  <span className="text-lg text-slate-400 line-through">
                    ₹{courseData.price}
                  </span>
                  <span className="bg-green-100 text-green-700 text-sm font-bold px-2 py-1 rounded-lg">
                    {discount}% off
                  </span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-200"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </button>
                  <Link
                    href="/cart"
                    className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
                  >
                    <Zap className="h-5 w-5" />
                    Buy Now
                  </Link>
                </div>

                <p className="text-center text-xs text-slate-400 mt-3">
                  30-day money-back guarantee
                </p>

                {/* Highlights */}
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <p className="font-semibold text-slate-900 mb-3 text-sm">
                    This course includes:
                  </p>
                  <div className="flex flex-col gap-2">
                    {courseData.highlights.slice(0, 5).map((h, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                        <span className="text-xs text-slate-600">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-8">

            {/* What You'll Learn */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                What You'll Learn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {courseData.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Course Curriculum
              </h2>
              <p className="text-slate-500 text-sm mb-5">
                {courseData.lectures} lectures • {courseData.duration} total
              </p>

              <div className="flex flex-col gap-3">
                {courseData.curriculum.map((section) => (
                  <div
                    key={section.id}
                    className="border border-slate-200 rounded-xl overflow-hidden"
                  >
                    {/* Section Header */}
                    <button
                      onClick={() =>
                        setExpandedSection(
                          expandedSection === section.id ? null : section.id
                        )
                      }
                      className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-4 w-4 text-blue-600" />
                        <span className="font-semibold text-slate-900 text-sm">
                          {section.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span>{section.lectures} lectures</span>
                        <span>{section.duration}</span>
                        {expandedSection === section.id ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                    </button>

                    {/* Section Topics */}
                    {expandedSection === section.id && (
                      <div className="p-4 flex flex-col gap-3">
                        {section.topics.map((topic, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0"
                          >
                            <Play className="h-4 w-4 text-slate-400 flex-shrink-0" />
                            <span className="text-sm text-slate-700">
                              {topic}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                Your Instructor
              </h2>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                  {courseData.instructorAvatar}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">
                    {courseData.instructor}
                  </h3>
                  <p className="text-blue-600 text-sm mb-3">
                    {courseData.instructorBio}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      4.8 Rating
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      50,000+ Students
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      IIT Alumni
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Purchase Card */}
          <div className="lg:hidden">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-slate-900">
                  ₹{courseData.discountPrice}
                </span>
                <span className="text-lg text-slate-400 line-through">
                  ₹{courseData.price}
                </span>
                <span className="bg-green-100 text-green-700 text-sm font-bold px-2 py-1 rounded-lg">
                  {discount}% off
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </button>
                <Link
                  href="/cart"
                  className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  <Zap className="h-5 w-5" />
                  Buy Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}