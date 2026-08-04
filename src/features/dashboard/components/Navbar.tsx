"use client";

import { Bell, Search } from "lucide-react";

export default function Navbar() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  return (
    <header className="mb-8 flex items-center justify-between">
      {/* Left */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900">
          {greeting} 👋
        </h2>

        <p className="mt-1 text-slate-500">
          Stay safe with SHEield AI
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-72 rounded-xl border border-slate-300 py-2 pl-10 pr-4 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Notification */}
        <button className="rounded-xl border border-slate-200 p-3 transition-all duration-300 hover:bg-slate-100">
          <Bell size={20} />
        </button>

        {/* User Avatar */}
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-lg font-semibold text-white shadow-md">
          P
        </div>
      </div>
    </header>
  );
}