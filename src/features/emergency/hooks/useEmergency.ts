"use client";

import { useMemo, useState } from "react";
import { emergencyData } from "../data/emergencyData";

export function useEmergency() {
  const [search, setSearch] = useState("");

  const contacts = useMemo(() => {
    return emergencyData.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return {
    search,
    setSearch,
    contacts,
  };
}