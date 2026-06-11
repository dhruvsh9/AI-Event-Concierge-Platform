export function LoadingPlanner() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-600" />
      </span>
      AI is planning your offsite...
    </div>
  );
}
