export function dateBounds(from: string, to: string) {
  const firstDay = from ? new Date(`${from}T00:00:00`) : undefined;
  const lastDay = to ? new Date(`${to}T00:00:00`) : undefined;
  lastDay?.setDate(lastDay.getDate() + 1);
  return {
    from: firstDay && Number.isFinite(firstDay.getTime()) ? firstDay.toISOString() : undefined,
    before: lastDay && Number.isFinite(lastDay.getTime()) ? lastDay.toISOString() : undefined,
  };
}

export function DateRange({ from, to, setFrom, setTo }: {
  from: string;
  to: string;
  setFrom: (value: string) => void;
  setTo: (value: string) => void;
}) {
  const style = "block rounded-lg border border-border bg-surface px-2 py-1.5 text-sm text-text";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="text-xs text-text-secondary">
        From
        <input type="date" value={from} max={to || undefined} onChange={(event) => setFrom(event.target.value)} className={style} />
      </label>
      <label className="text-xs text-text-secondary">
        Through
        <input type="date" value={to} min={from || undefined} onChange={(event) => setTo(event.target.value)} className={style} />
      </label>
    </div>
  );
}

export function MultiFilter<T extends string>({ label, options, selected, onChange }: {
  label: string;
  options: T[];
  selected: T[];
  onChange: (values: T[]) => void;
}) {
  return (
    <details className="relative">
      <summary className="cursor-pointer rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text">
        {label}{selected.length ? ` (${selected.length})` : ""}
      </summary>
      <div className="absolute left-0 z-10 mt-2 min-w-40 space-y-2 rounded-lg border border-border bg-surface px-3 py-2 shadow-lg">
        {options.map((value) => (
          <label key={value} className="flex cursor-pointer items-center gap-2 text-sm capitalize text-text">
            <input type="checkbox" checked={selected.includes(value)}
              onChange={(event) => onChange(event.target.checked ? [...selected, value] : selected.filter((item) => item !== value))} />
            {value.replaceAll("_", " ")}
          </label>
        ))}
      </div>
    </details>
  );
}
