"use client";

import EmergencyCard from "./EmergencyCard";
import SearchBar from "./SearchBar";
import { useEmergency } from "../hooks/useEmergency";

export default function EmergencyGrid() {
  const {
    search,
    setSearch,
    contacts,
  } = useEmergency();

  return (
    <>
      <div className="my-8">
        <SearchBar
          value={search}
          onChange={setSearch}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {contacts.map((item) => (
          <EmergencyCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </>
  );
}