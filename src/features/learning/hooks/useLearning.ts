"use client";

import { useMemo, useState } from "react";
import { learningData } from "../data/learningData";

export function useLearning() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const items = useMemo(() => {
    return learningData.filter((item) => {
      const matchCategory =
        category === "All" ||
        item.category === category;

      const matchSearch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.description
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [search, category]);

  return {
    search,
    setSearch,
    category,
    setCategory,
    items,
  };
}