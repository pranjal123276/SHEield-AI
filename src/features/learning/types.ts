export interface LearningSection {
  heading: string;
  content: string;
  points?: string[];
}

export interface LearningQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface LearningItem {
  id: number;
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  image: string;
  introduction: string;
  sections: LearningSection[];
  safetyTips: string[];
  questions: LearningQuestion[];
}

export interface Category {
  id: number;
  name: string;
}