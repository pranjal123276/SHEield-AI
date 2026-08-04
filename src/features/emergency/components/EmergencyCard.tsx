"use client";

import { PhoneCall } from "lucide-react";
import { EmergencyContact } from "../types";

interface Props {
  item: EmergencyContact;
}

export default function EmergencyCard({
  item,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500">
        <PhoneCall className="text-white" size={22} />
      </div>

      <h2 className="text-xl font-semibold">
        {item.name}
      </h2>

      <p className="mt-2 text-slate-500">
        {item.description}
      </p>

      <a
        href={`tel:${item.number}`}
        className="mt-5 inline-block rounded-xl bg-red-500 px-5 py-2 text-white transition hover:bg-red-600"
      >
        📞 {item.number}
      </a>
    </div>
  );
}