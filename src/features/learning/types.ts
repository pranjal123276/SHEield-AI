export interface LearningItem {
  id: number;
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  image: string;
}

export interface Category {
  id: number;
  name: string;
}