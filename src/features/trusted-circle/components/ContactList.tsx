"use client";

import ContactCard from "./ContactCard";
import { Contact } from "../types";

interface Props {
  contacts: Contact[];
  deleteContact: (id: string) => void;
}

export default function ContactList({
  contacts,
  deleteContact,
}: Props) {
  if (contacts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed p-10 text-center text-gray-500">
        No trusted contacts added yet.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onDelete={deleteContact}
        />
      ))}
    </div>
  );
}