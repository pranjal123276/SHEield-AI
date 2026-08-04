"use client";

import { useState } from "react";
import { Send, Mic, Paperclip } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
}

export default function ChatInput({
  onSend,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!message.trim()) return;

    onSend(message.trim());
    setMessage("");
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t bg-white p-4"
    >
      <div className="flex items-end gap-3 rounded-2xl border border-slate-300 bg-white p-3 shadow-sm">

        {/* Attachment (Future) */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <Paperclip size={20} />
        </button>

        {/* Message Input */}
        <textarea
          rows={1}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask SHEield AI anything..."
          className="max-h-40 flex-1 resize-none border-none bg-transparent outline-none"
        />

        {/* Voice (Future) */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <Mic size={20} />
        </button>

        {/* Send */}
        <button
          type="submit"
          disabled={!message.trim()}
          className="rounded-xl bg-blue-600 p-3 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Send size={20} />
        </button>

      </div>
    </form>
  );
}