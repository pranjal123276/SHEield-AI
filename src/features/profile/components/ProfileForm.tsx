"use client";

import { Profile } from "../types";
import { useState } from "react";


interface Props {
  profile: Profile;
  onSave: (data: Profile) => void;
}


export default function ProfileForm({
  profile,
  onSave,
}: Props) {


  const [form, setForm] = useState<Profile>(profile);



  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const { name, value } = e.target;


    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

  };



  return (

    <div className="rounded-xl border p-6 space-y-4">

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        className="w-full rounded-lg border p-2"
        placeholder="Name"
      />


      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        className="w-full rounded-lg border p-2"
        placeholder="Email"
      />


      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        className="w-full rounded-lg border p-2"
        placeholder="Phone"
      />


      <input
        name="emergencyContact"
        value={form.emergencyContact}
        onChange={handleChange}
        className="w-full rounded-lg border p-2"
        placeholder="Emergency Contact"
      />


      <input
        name="location"
        value={form.location}
        onChange={handleChange}
        className="w-full rounded-lg border p-2"
        placeholder="Location"
      />


      <input
        name="bloodGroup"
        value={form.bloodGroup}
        onChange={handleChange}
        className="w-full rounded-lg border p-2"
        placeholder="Blood Group"
      />



      <button
        onClick={() => onSave(form)}
        className="rounded-lg bg-primary px-5 py-2 text-primary-foreground"
      >
        Save Profile
      </button>


    </div>

  );

}