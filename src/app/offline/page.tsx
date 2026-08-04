export default function OfflinePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="rounded-3xl bg-white p-10 shadow-xl text-center">

        <h1 className="text-5xl mb-5">
          📴
        </h1>

        <h2 className="text-3xl font-bold">
          You're Offline
        </h2>

        <p className="mt-4 text-slate-500">
          Internet connection not available.
        </p>

        <p className="text-slate-500">
          Cached pages are still accessible.
        </p>

      </div>
    </div>
  );
}