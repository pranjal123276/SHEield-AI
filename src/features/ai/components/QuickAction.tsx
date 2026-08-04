"use client";

import { QUICK_ACTIONS } from "../constants";

interface QuickActionsProps {
  onSelect: (prompt: string) => void;
}

export default function QuickActions({
  onSelect,
}: QuickActionsProps) {
  return (
    <div className="mb-6">
      <h2 className="mb-4 text-lg font-semibold text-slate-700">
        Quick Actions
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action.id}
            onClick={() => onSelect(action.prompt)}
            className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-blue-500 hover:bg-blue-50 hover:shadow-md"
          >
            <h3 className="font-semibold text-slate-800">
              {action.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {action.prompt}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}