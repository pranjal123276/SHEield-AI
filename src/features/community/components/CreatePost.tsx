"use client";

import { useState } from "react";

interface Props {
  onPost: (text: string) => void;
}

export default function CreatePost({
  onPost,
}: Props) {
  const [text, setText] = useState("");

  return (
    <div className="rounded-2xl border bg-white p-5">
      <textarea
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Share a safety tip..."
        className="w-full rounded-xl border p-3"
      />

      <button
        onClick={() => {
          if (!text.trim()) return;
          onPost(text);
          setText("");
        }}
        className="mt-4 rounded-xl bg-pink-600 px-5 py-2 text-white"
      >
        Post
      </button>
    </div>
  );
}