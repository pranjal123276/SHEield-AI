"use client";

import { CATEGORIES } from "../constants";

interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="mb-8 flex flex-wrap gap-3">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.name)}
          className={`rounded-full px-5 py-2 transition ${
            selected === category.name
              ? "bg-pink-600 text-white"
              : "bg-white border border-slate-300 hover:border-pink-500"
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}