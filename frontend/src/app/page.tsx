import Link from "next/link";
import {
  BookOpen,
  Users,
  Award,
  Play,
  ArrowRight,
  Star,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

const stats = [
  { label: "Learners", value: "5M+" },
  { label: "Courses", value: "500+" },
  { label: "Educators", value: "200+" },
  { label: "Selections", value: "12,000+" },
];

const categories = [
  { name: "JEE", icon: "🔬", courses: 120 },
  { name: "NEET", icon: "🧬", courses: 95 },
  { name: "UPSC", icon: "🏛️", courses: 80 },
  { name: "Class 11-12", icon: "📚", courses: 150 },
  { name: "Class 9-10", icon: "✏️", courses: 110 },
  { name: "Coding", icon: "💻", courses: 60 },
];

const educators = [
  { name: "Dr. Rajesh Kumar", subject: "Physics, JEE", rating: 4.8, students: "125k", avatar: "👨‍🏫" },
  { name: "Dr. Priya Sharma", subject: "Biology, NEET", rating: 4.9, students: "98k", avatar: "👩‍🏫" },
  { name: "Prof. Amit Singh", subject: "GS, UPSC", rating: 4.7, students: "75k", avatar: "🧑‍🏫" },
  { name: "Dr. Vikram Nair", subject: "Physics, Class 12", rating: 4.8, students: "200k", avatar: "👨‍🏫" },
];

const featuredCourses = [
  { id: "1", title: "JEE Mains & Advanced Complete Course 2025", instructor: "Dr. Rajesh Kumar", rating: 4.8, students: 125000, price: 2999, discountPrice: 999, thumbnail: "🔭", category: "JEE", lectures: 450 },
  { id: "2", title: "NEET Biology Master Course", instructor: "Dr. Priya Sharma", rating: 4.9, students: 98000, price: 2499, discountPrice: 799, thumbnail: "🧬", category: "NEET", lectures: 380 },
  { id: "3", title: "UPSC Prelims + Mains Complete Batch", instructor: "Prof. Amit Singh", rating: 4.7, students: 75000, price: 3999, discountPrice: 1299, thumbnail: "🏛️", category: "UPSC", lectures: 600 },
  { id: "4", title: "Class 12 Physics — Board + JEE", instructor: "Dr. Vikram Nair", rating: 4.8, students: 200000, price: 1999, discountPrice: 599, thumbnail: "⚡", category: "Class 12", lectures: 280 },
];

const features = [
  "Live + recorded classes, available 24/7",
  "Study material in Hindi & English",
  "Doubt solving by expert educators",
  "Mock tests with detailed analysis",
  "Pricing built for every student",
  "Learn on mobile, tablet or desktop",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ===== HERO ===== */}
      <section className="bg-white py-14 lg:py-20 border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 bg-[#e3f9ee] text-[#009957] px-4 py-1.5 rounded-full text-sm font-bold w-fit">
                <ShieldCheck className="h-4 w-4" />
                India's most trusted exam-prep platform
              </div>

              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.05] tracking-tight">
                Crack your exam
                <br />
                with India's <span className="text-[#00b96b]">best educators</span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-md">
                Live classes, mock tests and personal mentorship for JEE, NEET,
                UPSC and school boards — at a price every student can afford.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/courses"
                  className="flex items-center justify-center gap-2 bg-[#00b96b] hover:bg-[#009957] text-white px-8 py-4 rounded-full font-bold text-base transition-all shadow-lg shadow-green-100"
                >
                  Explore Courses
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/register"
                  className="flex items-center justify-center gap-2 border-2 border-slate-200 hover:border-[#00b96b] text-slate-800 px-8 py-4 rounded-full font-bold text-base transition-all"
                >
                  <Play className="h-5 w-5 text-[#00b96b]" />
                  Try a Free Class
                </Link>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-2">
                  {["👨‍🎓", "👩‍🎓", "👨‍💻", "👩‍🔬"].map((emoji, i) => (
                    <div key={i} className="w-9 h-9 rounded-full bg-[#e3f9ee] border-2 border-white flex items-center justify-center text-sm">
                      {emoji}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-bold text-slate-900">5M+ learners</span> already on VidyaPath
                </p>
              </div>
            </div>

            {/* Right — Live class card */}
            <div className="relative hidden lg:flex justify-end">
              <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 p-7 w-full max-w-md">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 bg-[#e3f9ee] rounded-2xl flex items-center justify-center text-2xl">
                    🔬
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">JEE Advanced 2025</p>
                    <p className="text-sm text-slate-500">Dr. Rajesh Kumar</p>
                  </div>
                  <span className="ml-auto bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                    LIVE
                  </span>
                </div>
                <div className="bg-slate-900 rounded-2xl h-44 flex items-center justify-center mb-5">
                  <div className="w-14 h-14 bg-[#00b96b] rounded-full flex items-center justify-center">
                    <Play className="h-6 w-6 text-white ml-0.5" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600 bg-slate-50 rounded-xl p-3">
                  <span>👥 12,450 watching</span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" /> 4.9
                  </span>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-[#00b96b] text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                Free trial available
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS STRIP ===== */}
      <section className="py-10 bg-slate-900">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-extrabold text-white mb-1">{stat.value}</p>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              Choose your goal
            </h2>
            <p className="text-slate-600">Structured courses for every exam, every class</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={i}
                href={`/courses?category=${cat.name}`}
                className="bg-white border-2 border-slate-100 hover:border-[#00b96b] rounded-2xl p-5 text-center transition-all card-hover"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <p className="font-bold text-slate-800 text-sm mb-1">{cat.name}</p>
                <p className="text-xs text-slate-500">{cat.courses} courses</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EDUCATORS ===== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
              Learn from top educators
            </h2>
            <p className="text-slate-600">Ranked by students, not by us</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {educators.map((edu, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-slate-100 transition-all"
              >
                <div className="w-16 h-16 bg-[#e3f9ee] rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                  {edu.avatar}
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{edu.name}</h3>
                <p className="text-xs text-slate-500 mb-3">{edu.subject}</p>
                <div className="flex items-center justify-center gap-3 text-xs text-slate-600">
                  <span className="flex items-center gap-1 font-semibold">
                    <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
                    {edu.rating}
                  </span>
                  <span>{edu.students} students</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED COURSES ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
                Popular courses
              </h2>
              <p className="text-slate-600">Most enrolled this month</p>
            </div>
            <Link
              href="/courses"
              className="hidden md:flex items-center gap-2 text-[#00b96b] hover:text-[#009957] font-bold text-sm"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-100 hover:border-[#00b96b]/40 transition-all card-hover"
              >
                <div className="bg-gradient-to-br from-[#e3f9ee] to-slate-50 h-44 flex items-center justify-center text-7xl">
                  {course.thumbnail}
                </div>

                <div className="p-5 flex flex-col gap-3">
                  <span className="text-xs font-bold text-[#009957] bg-[#e3f9ee] px-3 py-1 rounded-full w-fit">
                    {course.category}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500">{course.instructor}</p>

                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-bold text-slate-700">{course.rating}</span>
                    <span className="text-xs text-slate-400">
                      ({(course.students / 1000).toFixed(0)}k students)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <span className="text-lg font-extrabold text-slate-900">
                      ₹{course.discountPrice}
                    </span>
                    <span className="text-sm text-slate-400 line-through">₹{course.price}</span>
                    <span className="text-xs text-[#00b96b] font-bold ml-auto">
                      {Math.round(((course.price - course.discountPrice) / course.price) * 100)}% off
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Why students choose <span className="text-[#00b96b]">VidyaPath</span>
              </h2>
              <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                Quality exam prep shouldn't depend on your pin code or your
                budget. We build for every student who's serious about results.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#00b96b] mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-10 bg-[#00b96b] hover:bg-[#009957] text-white px-7 py-3.5 rounded-full font-bold transition-all shadow-lg shadow-green-100"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {[
                { emoji: "🏆", title: "Top Rated", desc: "4.9/5 average rating across all courses" },
                { emoji: "💰", title: "Affordable", desc: "Courses starting at just ₹99" },
                { emoji: "📱", title: "Mobile First", desc: "Learn anywhere on any device" },
                { emoji: "🎯", title: "Result Focused", desc: "95% of students clear their exams" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white border border-slate-200 rounded-2xl p-6 text-center hover:border-[#00b96b]/40 hover:shadow-lg transition-all"
                >
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-[#00b96b]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
            Start preparing today
          </h2>
          <p className="text-green-50 text-lg mb-10">
            Join 5 million+ students already on the path to selection
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-[#00b96b] hover:bg-green-50 px-10 py-4 rounded-full font-extrabold text-lg transition-all shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/courses"
              className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-full font-extrabold text-lg transition-all"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-[#00b96b] p-2 rounded-lg">
                  <BookOpen className="h-4 w-4 text-white" />
                </div>
                <span className="text-white font-extrabold text-lg">
                  Vidya<span className="text-[#00ffa3]">Path</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed">
                India's most affordable online learning platform for competitive
                exam preparation.
              </p>
            </div>
            {[
              { title: "Courses", links: ["JEE Preparation", "NEET Preparation", "UPSC", "Class 11-12"] },
              { title: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
              { title: "Support", links: ["Help Center", "Contact Us", "Privacy Policy", "Terms"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-semibold mb-5">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <Link href="#" className="text-sm hover:text-[#00ffa3] transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>© 2025 VidyaPath. All rights reserved. Made with ❤️ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}