"use client";

import { useState } from "react";
import { Message } from "../types";

export function useAIChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  function addUserMessage(text: string) {
    const message: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, message]);
  }

  function addAssistantMessage(text: string) {
    const message: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, message]);
  }

  function clearChat() {
    setMessages([]);
  }

  return {
    messages,
    loading,
    setLoading,
    addUserMessage,
    addAssistantMessage,
    clearChat,
  };
}