"use client";

import ContactForm from "@/features/trusted-circle/components/ContactForm";
import ContactList from "@/features/trusted-circle/components/ContactList";
import { useContacts } from "@/features/trusted-circle/hooks/useContacts";

export default function TrustedCirclePage() {
  const {
    contacts,
    addContact,
    deleteContact,
  } = useContacts();

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-2 text-4xl font-bold">
        👨‍👩‍👧 Trusted Circle
      </h1>

      <p className="mb-8 text-gray-600">
        Add trusted family members and friends who can be contacted during emergencies.
      </p>

      <ContactForm addContact={addContact} />

      <ContactList
        contacts={contacts}
        deleteContact={deleteContact}
      />
    </main>
  );
}