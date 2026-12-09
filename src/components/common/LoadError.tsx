export function LoadError({ resource, retry }: { resource: string; retry: () => unknown }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl border border-red-500/20 bg-surface p-4">
      <p className="text-sm text-red-300">Could not load {resource}.</p>
      <button type="button" onClick={() => void retry()}
        className="rounded-lg border border-tint/10 px-3 py-1.5 text-sm text-text hover:bg-tint/10">
        Retry
      </button>
    </div>
  );
}
