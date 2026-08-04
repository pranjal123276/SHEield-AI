import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  iconBgColor?: string;
  iconColor?: string;
  className?: string;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  iconBgColor = "bg-blue-100",
  iconColor = "text-blue-600",
}: FeatureCardProps) {
  return (
    <div className="group rounded-2xl bg-white p-8 shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:ring-1 hover:ring-blue-100">
      <div
            className={`mb-6 inline-flex rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${iconBgColor}`}      >
        <Icon size={30} className={iconColor} />
      </div>

      <h3 className="mb-3 text-xl font-semibold">
        {title}
      </h3>

      <p className="leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}