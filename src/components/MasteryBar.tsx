/** Thin horizontal meter for a 0..1 mastery score. */
export function MasteryBar({ score, label }: { score: number; label: string }) {
  const pct = Math.round(score * 100);
  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={label}
    >
      <div className="h-full rounded-full bg-teal-600 dark:bg-teal-400" style={{ width: `${pct}%` }} />
    </div>
  );
}
