
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(request: Request) {
  try {
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const { message, history = [] } = await request.json();

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a valid message." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const chatHistory = Array.isArray(history)
      ? history
          .filter(
            (item: { role?: string; text?: string }) =>
              (item.role === "user" || item.role === "model") &&
              typeof item.text === "string"
          )
          .slice(-12)
          .map((item: { role: "user" | "model"; text: string }) => ({
            role: item.role,
            parts: [{ text: item.text.slice(0, 4000) }],
          }))
      : [];

    const chat = ai.chats.create({
      model: "gemini-3.5-flash-lite",
      history: chatHistory,
      config: {
        systemInstruction: `
You are SHEield AI, a supportive women's safety and empowerment assistant.

Your responsibilities:
- Help users with personal safety and emergency guidance.
- Provide general first-aid information.
- Explain women's rights and legal awareness in India.
- Help users identify cyber scams and online harassment.
- Give practical safe-travel suggestions.
- Respond with empathy, clarity and respect.
- Use simple English or Hinglish depending on the user's language.
- Give clear, actionable steps instead of unnecessarily long answers.

Safety rules:
- For immediate danger, advise contacting India's emergency number 112.
- Never claim to have contacted police, family or emergency services.
- Never pretend to track a user's live location.
- Do not present yourself as a doctor, lawyer or emergency service.
- For serious medical emergencies, advise immediate professional help.
- Protect the user's privacy and never request passwords or OTPs.
        `,
      },
    });

    const response = await chat.sendMessage({
      message: message.trim().slice(0, 4000),
    });

    return NextResponse.json({
      reply: response.text || "I couldn't generate a response. Please try again.",
    });
 } catch (error) {
  console.error("Gemini API error:", error);

  return NextResponse.json(
    {
      error: error instanceof Error ? error.message : "Unknown server error",
    },
    { status: 500 }
  );
}
}
