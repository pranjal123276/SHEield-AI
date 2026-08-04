import LearningCard from "./LearningCard";
import { LearningItem } from "../types";

interface Props {
  items: LearningItem[];
}

export default function LearningGrid({
  items,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <LearningCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}