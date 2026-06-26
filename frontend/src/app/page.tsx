import Link from "next/link";
import {
  BookOpen,
  Users,
  Award,
  Play,
  ArrowRight,
  Star,
  CheckCircle,
  GraduationCap,
  Sparkles,
  Clock,
  FlaskConical,
  Dna,
  Building2,
  Laptop,
  PenTool,
  Smartphone,
  Target,
  ChevronRight,
  Zap,
  ShieldCheck,
  Percent
} from "lucide-react";

const stats = [
  { label: "Students Enrolled", value: "5M+", icon: Users, desc: "Across India" },
  { label: "Courses Available", value: "500+", icon: BookOpen, desc: "Exam Prep & Coding" },
  { label: "Expert Instructors", value: "200+", icon: Award, desc: "IITians & Doctors" },
  { label: "Success Rate", value: "95%", icon: Star, desc: "Cleared Exams" },
];

const categories = [
  { name: "JEE Prep", icon: FlaskConical, courses: 120, color: "from-blue-500/10 to-indigo-500/10 border-blue-100 hover:border-blue-300 text-blue-600" },
  { name: "NEET Prep", icon: Dna, courses: 95, color: "from-emerald-500/10 to-teal-500/10 border-emerald-100 hover:border-emerald-300 text-emerald-600" },
  { name: "UPSC CSE", icon: Building2, courses: 80, color: "from-amber-500/10 to-orange-500/10 border-amber-100 hover:border-amber-300 text-amber-600" },
  { name: "Class 11-12", icon: BookOpen, courses: 150, color: "from-purple-500/10 to-violet-500/10 border-purple-100 hover:border-purple-300 text-purple-600" },
  { name: "Class 9-10", icon: PenTool, courses: 110, color: "from-rose-500/10 to-pink-500/10 border-rose-100 hover:border-rose-300 text-rose-600" },
  { name: "Coding", icon: Laptop, courses: 60, color: "from-cyan-500/10 to-sky-500/10 border-cyan-100 hover:border-cyan-300 text-cyan-600" },
];

const featuredCourses = [
  {
    id: "1",
    title: "JEE Mains & Advanced Complete Course 2025",
    instructor: "Dr. Rajesh Kumar",
    rating: 4.8,
    students: 125000,
    price: 2999,
    discountPrice: 999,
    icon: FlaskConical,
    color: "from-blue-500 to-indigo-600",
    category: "JEE",
    lectures: 450,
  },
  {
    id: "2",
    title: "NEET Biology Master Course",
    instructor: "Dr. Priya Sharma",
    rating: 4.9,
    students: 98000,
    price: 2499,
    discountPrice: 799,
    icon: Dna,
    color: "from-emerald-500 to-teal-600",
    category: "NEET",
    lectures: 380,
  },
  {
    id: "3",
    title: "UPSC Prelims + Mains Complete Batch",
    instructor: "Prof. Amit Singh",
    rating: 4.7,
    students: 75000,
    price: 3999,
    discountPrice: 1299,
    icon: Building2,
    color: "from-amber-500 to-orange-600",
    category: "UPSC",
    lectures: 600,
  },
  {
    id: "4",
    title: "Class 12 Physics — Board + JEE",
    instructor: "Dr. Vikram Nair",
    rating: 4.8,
    students: 200000,
    price: 1999,
    discountPrice: 599,
    icon: Zap,
    color: "from-purple-500 to-indigo-600",
    category: "Class 12",
    lectures: 280,
  },
];

const features = [
  "Live + Recorded classes available 24/7",
  "Study material in Hindi & English",
  "Doubt solving by expert teachers",
  "Mock tests with detailed analysis",
  "Affordable pricing for every student",
  "Learn on mobile, tablet or desktop",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden pt-20 pb-36 lg:pt-28 lg:pb-40 bg-gradient-glow">
        {/* Background Decorative Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs font-semibold w-fit mx-auto lg:mx-0 shadow-sm shadow-blue-500/5">
                <Sparkles className="h-3.5 w-3.5 text-blue-600 animate-pulse" />
                <span>India's Most Affordable EdTech Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                Learn From <br />
                <span className="text-gradient-primary">India's Best</span> Teachers
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Join millions of students preparing for JEE, NEET, UPSC, and board exams. Get high-quality, comprehensive learning materials at pricing that fits every family's budget.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 hover:-translate-y-0.5"
                >
                  Explore Courses
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Play className="h-4.5 w-4.5 text-blue-600" />
                  Watch Free Demo
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 border-t border-slate-200/60 mt-4">
                <div className="flex -space-x-3">
                  {["👨‍🎓", "👩‍🎓", "👨‍💻", "👩‍🔬"].map((emoji, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-white border-2 border-white flex items-center justify-center text-base shadow-md shadow-slate-300/30"
                    >
                      {emoji}
                    </div>
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-600">
                  <span className="font-bold text-slate-900">5 Million+</span> students already learning with us
                </p>
              </div>
            </div>

            {/* Right Content - Elegant Demo Player Panel */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="glass-card rounded-3xl p-6 border border-white/60 w-full max-w-md shadow-2xl shadow-slate-200/60 relative z-10 animate-float">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/10">
                    <FlaskConical className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">JEE Advanced 2025</p>
                    <p className="text-xs text-slate-500">Live Crash Course</p>
                  </div>
                  <span className="ml-auto bg-rose-50 border border-rose-100 text-rose-600 text-[10px] font-bold px-3 py-1 rounded-full animate-pulse flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                    LIVE
                  </span>
                </div>

                <div className="bg-slate-950 rounded-2xl h-52 flex items-center justify-center mb-5 relative group overflow-hidden cursor-pointer shadow-inner">
                  {/* Mock video background image */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-slate-950 opacity-90 group-hover:scale-105 transition-transform duration-500" />
                  <div className="w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-all duration-300 relative z-10 shadow-lg shadow-blue-600/30 group-hover:scale-110">
                    <Play className="h-7 w-7 fill-white ml-1" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-500 bg-slate-50/80 rounded-xl p-3 border border-slate-100">
                  <div>
                    <span className="block font-bold text-slate-800">12k+</span>
                    <span>Watching</span>
                  </div>
                  <div className="border-x border-slate-200">
                    <span className="block font-bold text-slate-800">★ 4.9</span>
                    <span>Rating</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800">450+</span>
                    <span>Lectures</span>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-5 -left-5 bg-emerald-500 text-white px-4 py-2 rounded-2xl font-bold text-xs shadow-lg shadow-emerald-500/20 border border-emerald-400/20 animate-pulse-slow z-20">
                ✓ Free Trial Available
              </div>
              <div className="absolute -bottom-5 -right-3 bg-white border border-slate-100 px-4 py-2 rounded-2xl shadow-xl shadow-slate-200/50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 z-20">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                Rank 1 in Affordability
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== STATS SECTION (MODERNIZED CARD LAYOUT) ===== */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/60 shadow-xl shadow-slate-200/40">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/60">
            {stats.map((stat, index) => (
              <div key={index} className={`flex flex-col items-center lg:items-start text-center lg:text-left ${index > 0 ? "pt-6 lg:pt-0 lg:pl-8" : ""}`}>
                <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl mb-4 w-fit shadow-inner">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-1">{stat.value}</p>
                <p className="text-sm font-semibold text-slate-800">{stat.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES SECTION ===== */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Explore <span className="text-gradient-primary">Categories</span>
            </h2>
            <p className="text-slate-500 text-base max-w-xl mx-auto">
              Choose from our wide range of exam preparation and coding courses designed by experts.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat, index) => (
              <Link
                key={index}
                href={`/courses?category=${cat.name}`}
                className="block bg-white border border-slate-100 rounded-3xl p-6 text-center hover-premium-shadow group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} mb-5 flex items-center justify-center group-hover:scale-110 transition-all duration-300 mx-auto`}>
                  <cat.icon className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm mb-1 leading-snug group-hover:text-blue-600 transition-colors">
                    {cat.name}
                  </p>
                  <p className="text-xs text-slate-400">{cat.courses} Courses</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED COURSES ===== */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-16 gap-6">
            <div className="text-center sm:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                Featured <span className="text-gradient-primary">Courses</span>
              </h2>
              <p className="text-slate-500 text-base">
                Top rated and most popular courses by expert instructors.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-bold text-sm bg-blue-50 px-4 py-2 rounded-xl transition-all"
            >
              View All Courses <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden hover-premium-shadow flex flex-col group"
              >
                {/* Visual Top Area */}
                <div className={`bg-gradient-to-br ${course.color} h-48 flex flex-col justify-end p-5 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
                  
                  {/* Absolute Badge */}
                  <span className="absolute top-4 left-4 text-[10px] font-extrabold text-slate-900 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">
                    {course.category}
                  </span>
                  
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md text-white rounded-2xl flex items-center justify-center self-center shadow-lg group-hover:scale-110 transition-transform duration-300 mb-2">
                    <course.icon className="h-8 w-8" />
                  </div>
                  
                  <div className="flex items-center justify-between text-white/90 text-xs mt-auto">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {course.lectures} Lectures
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {(course.students / 1000).toFixed(0)}k Students
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <h3 className="font-bold text-slate-800 text-sm leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">{course.instructor}</p>
                    
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center text-amber-400">
                        <Star className="h-3.5 w-3.5 fill-amber-400" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">
                        {course.rating}
                      </span>
                      <span className="text-slate-300">|</span>
                      <span className="text-xs font-semibold text-slate-400">
                        Recommended
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="block text-lg font-black text-slate-900">
                        ₹{course.discountPrice}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{course.price}
                      </span>
                    </div>
                    <span className="text-xs bg-emerald-50 text-emerald-700 font-extrabold px-2.5 py-1 rounded-lg">
                      {Math.round(
                        ((course.price - course.discountPrice) / course.price) * 100
                      )}% OFF
                    </span>
                  </div>
                  
                  <Link 
                    href={`/courses/${course.id}`}
                    className="block w-full text-center bg-slate-50 group-hover:bg-blue-600 text-slate-700 group-hover:text-white py-3 rounded-2xl font-bold text-xs transition-all duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Why Students Choose <br />
                  <span className="text-gradient-primary">VidyaPath?</span>
                </h2>
                <p className="text-slate-500 text-base leading-relaxed">
                  We believe premium quality education should be accessible to every student in India, regardless of their financial background.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 text-xs font-semibold leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-2xl font-bold text-sm transition-all shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 w-fit"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Right Grid Content */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Star, title: "Top Rated", desc: "4.9/5 average rating across all courses", bg: "bg-blue-50 text-blue-600" },
                { icon: Percent, title: "Affordable", desc: "Premium batches starting at just ₹99", bg: "bg-emerald-50 text-emerald-600" },
                { icon: Smartphone, title: "Mobile First", desc: "Learn anywhere, anytime on any device", bg: "bg-purple-50 text-purple-600" },
                { icon: Target, title: "Result Focused", desc: "Structured syllabus to help you clear exams", bg: "bg-amber-50 text-amber-600" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-100 rounded-3xl p-6 hover-premium-shadow flex flex-col gap-4"
                >
                  <div className={`p-3.5 rounded-2xl ${item.bg} w-fit shadow-inner`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-base mb-1.5">{item.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent)] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col gap-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Start Your Learning Journey Today
          </h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            Join 5 million+ students who are already achieving their dreams with VidyaPath's live courses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold text-base transition-all shadow-lg shadow-blue-600/10 hover:shadow-blue-600/25 hover:-translate-y-0.5"
            >
              Get Started Free
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white border border-white/20 px-10 py-4 rounded-2xl font-bold text-base transition-all hover:-translate-y-0.5"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-slate-950 text-slate-500 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-white font-bold text-lg tracking-tight">
                  Vidya<span className="text-blue-500">Path</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 font-medium">
                India's most affordable online learning platform for competitive exam preparation.
              </p>
            </div>

            {[
              {
                title: "Courses",
                links: ["JEE Preparation", "NEET Preparation", "UPSC", "Class 11-12"],
              },
              {
                title: "Company",
                links: ["About Us", "Careers", "Blog", "Press"],
              },
              {
                title: "Support",
                links: ["Help Center", "Contact Us", "Privacy Policy", "Terms"],
              },
            ].map((col, i) => (
              <div key={i} className="space-y-5">
                <h4 className="text-white font-bold text-xs uppercase tracking-widest">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href="#"
                        className="text-xs hover:text-blue-500 transition-colors font-medium"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>
          <div className="border-t border-slate-900 pt-8 text-center text-xs text-slate-600 font-medium flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© 2026 VidyaPath. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Made with <span className="text-rose-500 animate-pulse">❤️</span> in India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}