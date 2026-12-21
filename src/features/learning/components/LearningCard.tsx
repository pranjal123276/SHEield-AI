
import { Clock, BookOpen } from "lucide-react";
import { LearningItem } from "../types";

interface Props {
  item: LearningItem;
  onLearn: (item: LearningItem) => void;
}

export default function LearningCard({ item, onLearn }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="h-40 bg-gradient-to-r from-pink-400 to-purple-500" />

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-pink-600">
            {item.category}
          </span>

          <span className="text-xs text-slate-500">
            {item.level}
          </span>
        </div>

        <h3 className="text-xl font-bold">{item.title}</h3>

        <p className="mt-2 text-sm text-slate-600">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Clock size={16} />
            {item.duration}
          </div>

         <button
  onClick={() => {
    console.log("Learn clicked:", item.title);
    onLearn(item);
  }}
  className="flex items-center gap-2 rounded-xl bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"
>
  <BookOpen size={16} />
  Learn
</button>
        </div>
      </div>
    </div>
  );
}
