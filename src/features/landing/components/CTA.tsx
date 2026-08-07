"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-20 text-center text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-4xl font-bold md:text-5xl">
          Your Safety Starts Today
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg md:text-xl">
          Join thousands of women who are preparing, learning, and staying
          protected with AI-powered safety features.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* Get Started */}
          <Link
            href="/auth/login"
            className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Get Started
          </Link>

          {/* Explore Features */}
          <Link
            href="/#features"
            className="flex items-center gap-2 rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-600"
          >
            Explore Features
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}