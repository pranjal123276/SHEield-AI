"use client";

import { Trash2 } from "lucide-react";
import { Contact } from "../types";

interface Props {
  contact: Contact;
  onDelete: (id: string) => void;
}

export default function ContactCard({
  contact,
  onDelete,
}: Props) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-white p-4 shadow-sm">
      <div>
        <h3 className="font-semibold">{contact.name}</h3>

        <p className="text-sm text-slate-500">
          {contact.relation}
        </p>

        <p className="text-sm">
          {contact.phone}
        </p>
      </div>

      <button
        onClick={() => onDelete(contact.id)}
        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}