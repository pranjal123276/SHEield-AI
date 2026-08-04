"use client";

import Link from "next/link";

export default function ForgotPasswordForm() {
  return (
    <form className="space-y-6">
      {/* Email */}
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700"
        >
          Email
        </label>

        <input
          id="email"
          type="email"
          placeholder="Enter your registered email"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Reset Button */}
      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 active:scale-95"
      >
        Send Reset Link
      </button>

      {/* Back to Login */}
      <p className="text-center text-sm text-slate-600">
        Remember your password?{" "}
        <Link
          href="/auth/login"
          className="font-semibold text-blue-600 hover:underline"
        >
          Back to Login
        </Link>
      </p>
    </form>
  );
}