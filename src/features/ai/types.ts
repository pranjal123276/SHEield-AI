export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

export interface QuickAction {
  id: number;
  title: string;
  prompt: string;
}