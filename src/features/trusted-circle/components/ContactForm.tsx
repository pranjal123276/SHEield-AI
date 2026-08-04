"use client";

import { useState } from "react";
import { Contact } from "../types";

interface ContactFormProps {
  addContact: (contact: Contact) => void;
}

export default function ContactForm({
  addContact,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("");

  const [phoneError, setPhoneError] = useState("");
  const [formError, setFormError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setFormError("");
    setPhoneError("");

    if (!name.trim() || !phone.trim() || !relation.trim()) {
      setFormError("Please fill all fields.");
      return;
    }

    // Indian mobile number validation
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(phone)) {
      setPhoneError("Enter a valid 10-digit mobile number.");
      return;
    }

    addContact({
      id: crypto.randomUUID(),
      name: name.trim(),
      phone,
      relation: relation.trim(),
    });

    setName("");
    setPhone("");
    setRelation("");
    setPhoneError("");
    setFormError("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 rounded-2xl border bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-xl font-semibold">
        Add Trusted Contact
      </h2>

      {formError && (
        <p className="mb-4 text-sm text-red-500">
          {formError}
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-xl border p-3 outline-none focus:border-blue-500"
        />

        {/* Phone */}
        <div>
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            maxLength={10}
            onChange={(e) => {
              const value = e.target.value
                .replace(/\D/g, "")
                .slice(0, 10);

              setPhone(value);
              setPhoneError("");
            }}
            className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
          />

          {phoneError && (
            <p className="mt-1 text-sm text-red-500">
              {phoneError}
            </p>
          )}
        </div>

        {/* Relation */}
        <input
          type="text"
          placeholder="Relation (Mother, Friend...)"
          value={relation}
          onChange={(e) => setRelation(e.target.value)}
          className="rounded-xl border p-3 outline-none focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
      >
        Add Contact
      </button>
    </form>
  );
}