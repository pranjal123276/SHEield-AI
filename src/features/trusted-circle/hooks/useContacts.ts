"use client";

import { useEffect, useState } from "react";
import { Contact } from "../types";

const STORAGE_KEY = "trusted_contacts";

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  function addContact(contact: Contact) {
    setContacts((prev) => [...prev, contact]);
  }

  function deleteContact(id: string) {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  }

  return {
    contacts,
    addContact,
    deleteContact,
  };
}