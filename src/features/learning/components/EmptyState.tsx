export default function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <h2 className="text-xl font-bold text-slate-700">
        No learning topics found
      </h2>

      <p className="mt-2 text-slate-500">
        Try another search or category.
      </p>
    </div>
  );
}