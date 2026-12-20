"use client";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import QuickActions from "./QuickAction";
import TypingIndicator from "./TypingIndicator";

import { useAIChat } from "../hooks/useAIChat";
import { askAI } from "../services/aiService";

export default function ChatBox() {
  const {
    messages,
    loading,
    setLoading,
    addUserMessage,
    addAssistantMessage,
  } = useAIChat();

  
async function handleSend(text: string) {
  if (loading || !text.trim()) return;

  addUserMessage(text);
  setLoading(true);

  try {
    const history = messages.map((message) => ({
      role: message.role === "assistant" ? "model" as const : "user" as const,
      text: message.text,
    }));

    const reply = await askAI(text, history);

    addAssistantMessage(reply);
  } catch (error) {
    console.error("Chat error:", error);

    addAssistantMessage(
      error instanceof Error
        ? error.message
        : "Sorry, I couldn't process your request right now."
    );
  } finally {
    setLoading(false);
  }
}


return (
  <div className="flex h-[80vh] flex-col rounded-3xl border bg-white shadow-sm">

    {/* Header */}
    <div className="border-b p-6">
      <h2 className="text-2xl font-bold">
        🤖 SHEield AI Assistant
      </h2>

      <p className="mt-1 text-slate-500">
        Ask anything about women safety, first aid,
        cyber safety, legal rights and emergency help.
      </p>
    </div>

    {/* Messages */}
    <div className="flex-1 overflow-y-auto p-6">

      {messages.length === 0 && (
        <QuickActions onSelect={handleSend} />
      )}

      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
        />
      ))}

      {loading && <TypingIndicator />}

    </div>

    {/* Input */}
    <ChatInput onSend={handleSend} />

  </div>
);
}