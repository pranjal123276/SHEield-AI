
"use client";

import { useState } from "react";

import Hero from "@/features/learning/components/Hero";
import SearchBar from "@/features/learning/components/SearchBar";
import CategoryFilter from "@/features/learning/components/CategoryFilter";
import LearningGrid from "@/features/learning/components/LearningGrid";
import EmptyState from "@/features/learning/components/EmptyState";
import LearningLesson from "@/features/learning/components/LearningLesson";

import { useLearning } from "@/features/learning/hooks/useLearning";
import { LearningItem } from "@/features/learning/types";

export default function LearningPage() {
  const {
    search,
    setSearch,
    category,
    setCategory,
    items,
  } = useLearning();

  const [selectedLesson, setSelectedLesson] =
    useState<LearningItem | null>(null);

  if (selectedLesson) {
    return (
      <LearningLesson
        item={selectedLesson}
        onBack={() => setSelectedLesson(null)}
      />
    );
  }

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
        <LearningGrid
          items={items}
          onLearn={setSelectedLesson}
        />
      ) : (
        <EmptyState />
      )}
    </div>
  );
}
