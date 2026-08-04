interface EmergencyStatusProps {
  title: string;
  description: string;
}

export default function EmergencyStatus({
  title,
  description,
}: EmergencyStatusProps) {
  return (
    <div className="mt-10 w-full max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center">

      <h2 className="text-2xl font-bold text-red-600">
        {title}
      </h2>

      <p className="mt-3 text-slate-600">
        {description}
      </p>

    </div>
  );
}