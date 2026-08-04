"use client";

import Link from "next/link";
import PasswordInput from "./PasswordInput";

export default function ResetPasswordForm() {
  return (
    <form className="space-y-6">
      <PasswordInput
        id="newPassword"
        label="New Password"
      />

      <PasswordInput
        id="confirmPassword"
        label="Confirm Password"
      />

      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 active:scale-95"
      >
        Reset Password
      </button>

      <p className="text-center text-sm text-slate-600">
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