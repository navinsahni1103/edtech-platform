"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Star, Users, BookOpen, Filter } from "lucide-react";

const allBatches = [
  { id: "1", title: "JEE Mains & Advanced Complete Course 2025", instructor: "Dr. Rajesh Kumar", rating: 4.8, students: 125000, price: 999, originalPrice: 2999, thumbnail: "🔭", category: "JEE", level: "Advanced", tag: "BESTSELLER", language: "Hindi + English", status: "Ongoing", started: "1st Jan'25" },
  { id: "2", title: "NEET Biology Master Course", instructor: "Dr. Priya Sharma", rating: 4.9, students: 98000, price: 799, originalPrice: 2499, thumbnail: "🧬", category: "NEET", level: "Intermediate", tag: "TOP RATED", language: "Hindi", status: "Ongoing", started: "15th Jan'25" },
  { id: "3", title: "UPSC Prelims + Mains Complete Batch", instructor: "Prof. Amit Singh", rating: 4.7, students: 75000, price: 1299, originalPrice: 3999, thumbnail: "🏛️", category: "UPSC", level: "Advanced", tag: "NEW", language: "English", status: "Ongoing", started: "1st Feb'25" },
  { id: "4", title: "Class 12 Physics — Board + JEE", instructor: "Dr. Vikram Nair", rating: 4.8, students: 200000, price: 599, originalPrice: 1999, thumbnail: "⚡", category: "Class 12", level: "Intermediate", tag: "POPULAR", language: "Hindi + English", status: "Ongoing", started: "10th Jan'25" },
  { id: "5", title: "Class 11 Mathematics Complete Course", instructor: "Prof. Sunita Rao", rating: 4.7, students: 150000, price: 499, originalPrice: 1799, thumbnail: "📐", category: "Class 11", level: "Beginner", tag: "", language: "Hindi", status: "Ongoing", started: "5th Jan'25" },
  { id: "6", title: "Python Programming Zero to Hero", instructor: "Mr. Arjun Dev", rating: 4.9, students: 80000, price: 899, originalPrice: 2999, thumbnail: "🐍", category: "Coding", level: "Beginner", tag: "NEW", language: "English", status: "Ongoing", started: "20th Jan'25" },
  { id: "7", title: "NEET Chemistry Complete Batch", instructor: "Dr. Meena Iyer", rating: 4.8, students: 90000, price: 699, originalPrice: 2299, thumbnail: "⚗️", category: "NEET", level: "Intermediate", tag: "", language: "Hindi + English", status: "Ongoing", started: "12th Jan'25" },
  { id: "8", title: "Class 10 Science + Maths Board Prep", instructor: "Ms. Kavya Reddy", rating: 4.6, students: 220000, price: 399, originalPrice: 1499, thumbnail: "🔬", category: "Class 10", level: "Beginner", tag: "BESTSELLER", language: "Hindi", status: "Ongoing", started: "3rd Jan'25" },
];

const categories = ["All", "JEE", "NEET", "UPSC", "Class 12", "Class 11", "Class 10", "Coding"];

export default function BatchesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = allBatches.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.instructor.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "All" || b.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="p-6 lg:p-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">Batches</h1>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search for a batch..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#00b96b] bg-white"
          />
        </div>
      </div>

      {/* Explore PW style quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Modules & Books", icon: "📚" },
          { label: "Test Series", icon: "📝" },
          { label: "Mock Tests", icon: "🎯" },
          { label: "Study Material", icon: "📖" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3 hover:border-[#00b96b]/40 hover:shadow-sm transition-all cursor-pointer"
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-sm font-semibold text-slate-700">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <Filter className="h-4 w-4 text-slate-400" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
              selectedCategory === cat
                ? "bg-[#00b96b] text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:border-[#00b96b]/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-sm text-slate-500 mb-4">
        <span className="font-bold text-slate-900">{filtered.length}</span> courses available
      </p>

      {/* Batch Grid — PW style cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((batch) => (
          <Link
            key={batch.id}
            href={`/courses/${batch.id}`}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#00b96b]/30 transition-all group"
          >
            {/* Thumbnail */}
            <div className="relative bg-gradient-to-br from-[#e3f9ee] via-slate-50 to-slate-100 h-40 flex items-center justify-center text-7xl">
              {batch.thumbnail}
              {batch.tag && (
                <span className="absolute top-3 left-3 text-[10px] font-extrabold text-white bg-[#00b96b] px-2 py-0.5 rounded-full">
                  {batch.tag}
                </span>
              )}
              <span className="absolute top-3 right-3 text-[10px] font-bold text-slate-600 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                {batch.language}
              </span>
            </div>

            {/* Content */}
            <div className="p-4">
              <span className="text-[10px] font-bold text-[#009957] bg-[#e3f9ee] px-2 py-0.5 rounded-full">
                {batch.category}
              </span>

              <h3 className="font-bold text-slate-900 text-sm mt-2 mb-1 line-clamp-2 leading-snug">
                {batch.title}
              </h3>

              <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                <BookOpen className="h-3 w-3" />
                <span>{batch.instructor}</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                <span className="flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 bg-[#00b96b] rounded-full" />
                  {batch.status}
                </span>
                <span>•</span>
                <span>Started {batch.started}</span>
              </div>

              <div className="flex items-center gap-1 mb-3">
                <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold text-slate-700">{batch.rating}</span>
                <span className="text-xs text-slate-400">
                  ({(batch.students / 1000).toFixed(0)}k students)
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div>
                  <span className="text-lg font-extrabold text-slate-900">₹{batch.price}</span>
                  <span className="text-xs text-slate-400 line-through ml-2">₹{batch.originalPrice}</span>
                  <span className="text-xs text-[#00b96b] font-bold ml-2">
                    {Math.round(((batch.originalPrice - batch.price) / batch.originalPrice) * 100)}% OFF
                  </span>
                </div>
                <button className="bg-slate-900 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1">
                  Buy Now
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <p className="font-bold text-slate-900 mb-1">No batches found</p>
          <p className="text-slate-500 text-sm">Try a different search or category</p>
        </div>
      )}
    </div>
  );
}