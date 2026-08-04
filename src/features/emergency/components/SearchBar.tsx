"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <div className="relative">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        size={18}
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search emergency service..."
        className="w-full rounded-2xl border border-slate-300 bg-white py-3 pl-11 pr-4 shadow-sm outline-none transition focus:border-red-500"
      />
    </div>
  );
}