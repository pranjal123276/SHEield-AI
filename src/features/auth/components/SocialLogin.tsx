import { Globe } from "lucide-react";

export default function SocialLogin() {
  return (
    <>
      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />

        <span className="text-sm text-slate-500">
          OR
        </span>

        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <button
        type="button"
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 font-medium transition-all duration-300 hover:bg-slate-50 hover:shadow-md active:scale-95"
      >
        <Globe size={20} />

        Continue with Google
      </button>
    </>
  );
}