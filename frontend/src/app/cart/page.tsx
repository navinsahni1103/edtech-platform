"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { removeFromCart, clearCart } from "@/store/slices/cartSlice";
import Link from "next/link";
import { Trash2, ShoppingCart, ArrowRight, BookOpen, Tag } from "lucide-react";
import toast from "react-hot-toast";

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, totalPrice, totalItems } = useSelector(
    (state: RootState) => state.cart
  );

  const handleRemove = (id: string, title: string) => {
    dispatch(removeFromCart(id));
    toast.success(`"${title.slice(0, 30)}..." removed from cart`);
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success("Cart cleared!");
  };

  // Empty Cart
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Your cart is empty
          </h2>
          <p className="text-slate-500 mb-8">
            Looks like you haven't added any courses yet
          </p>
          <Link
            href="/courses"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all inline-flex items-center gap-2"
          >
            <BookOpen className="h-5 w-5" />
            Browse Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Shopping Cart
            </h1>
            <p className="text-slate-500 mt-1">
              {totalItems} {totalItems === 1 ? "course" : "courses"} in cart
            </p>
          </div>
          <button
            onClick={handleClearCart}
            className="text-red-500 hover:text-red-600 text-sm font-semibold flex items-center gap-1 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex gap-4 hover:border-blue-200 transition-all"
              >
                {/* Thumbnail */}
                <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-sky-100 rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                  {item.thumbnail}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 text-sm leading-snug mb-1 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">
                    {item.instructor}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-slate-900">
                      ₹{item.discountPrice}
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      ₹{item.price}
                    </span>
                    <span className="text-xs text-green-600 font-semibold">
                      {Math.round(
                        ((item.price - (item.discountPrice || item.price)) /
                          item.price) *
                          100
                      )}% off
                    </span>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(item.id, item.title)}
                  className="text-slate-400 hover:text-red-500 transition-colors flex-shrink-0 self-start mt-1"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-20">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                Order Summary
              </h2>

              {/* Price Breakdown */}
              <div className="flex flex-col gap-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    Subtotal ({totalItems} courses)
                  </span>
                  <span className="font-semibold text-slate-900">
                    ₹{totalPrice}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Discount</span>
                  <span className="font-semibold text-green-600">
                    Applied ✓
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">GST (18%)</span>
                  <span className="font-semibold text-slate-900">
                    ₹{Math.round(totalPrice * 0.18)}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4 mb-5">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-900 text-lg">
                    Total
                  </span>
                  <span className="font-bold text-slate-900 text-lg">
                    ₹{Math.round(totalPrice * 1.18)}
                  </span>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="flex gap-2 mb-5">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors">
                  Apply
                </button>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => toast.success("Redirecting to payment...")}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight className="h-5 w-5" />
              </button>

              <p className="text-center text-xs text-slate-400 mt-3">
                Secured by Razorpay 🔒
              </p>

              {/* Continue Shopping */}
              <Link
                href="/courses"
                className="block text-center text-blue-600 hover:text-blue-700 text-sm font-semibold mt-4 transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}