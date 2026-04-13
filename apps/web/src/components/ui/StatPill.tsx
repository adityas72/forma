export function StatPill({ label }: { label: string }) {
  return (
    <div className="rounded-full border border-black/5 bg-white/75 px-4 py-3 text-sm font-medium shadow-panel dark:border-white/10 dark:bg-white/5">
      {label}
    </div>
  );
}
