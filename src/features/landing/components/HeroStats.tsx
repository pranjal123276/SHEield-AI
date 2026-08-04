const stats = [
  { title: "Voice Enabled", value: "24/7" },
  { title: "Offline Support", value: "PWA" },
  { title: "Safety Modules", value: "10+" },
  { title: "Languages", value: "3" },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 gap-4 pt-4 md:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border bg-white p-4 text-center shadow-sm"
        >
          <h3 className="text-2xl font-bold text-blue-600">
            {item.value}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {item.title}
          </p>
        </div>
      ))}
    </div>
  );
}