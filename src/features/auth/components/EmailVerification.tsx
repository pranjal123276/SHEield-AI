import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function EmailVerification() {
  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="rounded-full bg-green-100 p-5">
          <CheckCircle2
            size={60}
            className="text-green-600"
          />
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Email Verified!
        </h1>

        <p className="mt-3 leading-7 text-slate-600">
          Your email has been successfully verified.
          You can now access all SHEield AI features.
        </p>
      </div>

      <Link
        href="/auth/login"
        className="inline-flex w-full justify-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 active:scale-95"
      >
        Continue to Login
      </Link>
    </div>
  );
}