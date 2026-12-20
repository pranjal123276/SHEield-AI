
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase";
import { Contact } from "../types";

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeContacts: (() => void) | undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      unsubscribeContacts?.();
      setContacts([]);

      if (!user) {
        setLoading(false);
        return;
      }

      setLoading(true);

      const contactsRef = collection(
        db,
        "users",
        user.uid,
        "trustedContacts"
      );

      unsubscribeContacts = onSnapshot(
        contactsRef,
        (snapshot) => {
          const savedContacts = snapshot.docs.map((item) => ({
            id: item.id,
            name: item.data().name,
            phone: item.data().phone,
            relation: item.data().relation,
          })) as Contact[];

          setContacts(savedContacts);
          setLoading(false);
        },
        (error) => {
          console.error("Contacts loading error:", error);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribeAuth();
      unsubscribeContacts?.();
    };
  }, []);

  async function addContact(contact: Contact) {
    const user = auth.currentUser;

    if (!user) {
      throw new Error("Please login first.");
    }

    await setDoc(
      doc(db, "users", user.uid, "trustedContacts", contact.id),
      contact
    );
  }

  async function deleteContact(id: string) {
    const user = auth.currentUser;

    if (!user) {
      throw new Error("Please login first.");
    }

    await deleteDoc(
      doc(db, "users", user.uid, "trustedContacts", id)
    );
  }

  return {
    contacts,
    addContact,
    deleteContact,
    loading,
  };
}
