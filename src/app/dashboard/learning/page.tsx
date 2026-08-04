"use client";

import Hero from "@/features/learning/components/Hero";
import SearchBar from "@/features/learning/components/SearchBar";
import CategoryFilter from "@/features/learning/components/CategoryFilter";
import LearningGrid from "@/features/learning/components/LearningGrid";
import EmptyState from "@/features/learning/components/EmptyState";

import { useLearning } from "@/features/learning/hooks/useLearning";

export default function LearningPage() {
  const {
    search,
    setSearch,
    category,
    setCategory,
    items,
  } = useLearning();

  return (
    <div className="space-y-6">
      <Hero />

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <CategoryFilter
        selected={category}
        onSelect={setCategory}
      />

      {items.length > 0 ? (
        <LearningGrid items={items} />
      ) : (
        <EmptyState />
      )}
    </div>
  );
}