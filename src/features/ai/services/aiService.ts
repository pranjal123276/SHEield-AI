
interface ChatHistoryItem {
  role: "user" | "model";
  text: string;
}

export async function askAI(
  prompt: string,
  history: ChatHistoryItem[] = []
): Promise<string> {
  const response = await fetch("/api/ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: prompt,
      history,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to get AI response.");
  }

  return data.reply;
}
