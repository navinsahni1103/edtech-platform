"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { logout } from "@/store/slices/authSlice";
import {
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  ClipboardList,
  FlaskConical,
  Library,
  ShoppingCart,
  LogOut,
  User,
  ChevronRight,
} from "lucide-react";

const navSections = [
  {
    label: "LEARN ONLINE",
    items: [
      { label: "Study", href: "/study", icon: LayoutDashboard },
      { label: "Batches", href: "/batches", icon: GraduationCap },
      { label: "Library", href: "/library", icon: Library },
    ],
  },
  {
    label: "STUDY PACKS",
    items: [
      { label: "Test Series", href: "/test-series", icon: FlaskConical },
      { label: "My Tests", href: "/my-tests", icon: ClipboardList },
      { label: "My Learning", href: "/my-learning", icon: BookOpen },
    ],
  },
  {
    label: "MORE",
    items: [
      { label: "Cart", href: "/cart", icon: ShoppingCart },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <aside className="w-64 bg-white border-r border-slate-100 h-screen flex flex-col sticky top-0 flex-shrink-0 shadow-sm">

      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="bg-[#00b96b] p-2 rounded-xl">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-extrabold text-slate-900 tracking-tight">
            Vidya<span className="text-[#00b96b]">Path</span>
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {navSections.map((section) => (
          <div key={section.label} className="mb-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">
              {section.label}
            </p>
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                      isActive
                        ? "bg-[#e3f9ee] text-[#009957]"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <item.icon
                      className={`h-[18px] w-[18px] flex-shrink-0 ${
                        isActive
                          ? "text-[#00b96b]"
                          : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    />
                    <span className="text-sm font-semibold">{item.label}</span>
                    {isActive && (
                      <ChevronRight className="h-3.5 w-3.5 ml-auto text-[#00b96b]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className="border-t border-slate-100 p-4">
        {user ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-50">
              <div className="w-9 h-9 rounded-full bg-[#e3f9ee] flex items-center justify-center flex-shrink-0">
                <User className="h-5 w-5 text-[#00b96b]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate capitalize">{user.role}</p>
              </div>
            </div>
            <button
              onClick={() => dispatch(logout())}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition-colors w-full"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-semibold">Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 border border-slate-200 hover:border-[#00b96b] text-slate-700 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="flex items-center justify-center gap-2 bg-[#00b96b] hover:bg-[#009957] text-white px-4 py-2.5 rounded-xl font-bold text-sm transition-all"
            >
              Sign Up Free
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}