"use client";

import ChatBox from "@/features/ai/components/ChatBox";

export default function AIPage() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          🤖 SHEield AI Assistant
        </h1>

        <p className="mt-2 text-slate-600">
          Ask anything related to women&apos;s safety, legal rights,
          first aid, cyber safety, emergency guidance, or safe travel.
        </p>
      </div>

      <ChatBox />
    </main>
  );
}