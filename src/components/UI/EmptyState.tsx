interface EmptyStateProps {
  title: string;
  description: string;
}

/** Shown when a list has nothing to display: no transactions, or no search matches. */
export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="neu-inset flex flex-col items-center gap-3 rounded-2xl px-6 py-14 text-center">
      <div className="neu-raised-sm flex h-14 w-14 items-center justify-center rounded-full text-2xl">
        🗂️
      </div>
      <p className="font-[var(--font-display)] font-semibold text-[var(--text-primary)]">
        {title}
      </p>
      <p className="max-w-xs text-sm text-[var(--text-muted)]">{description}</p>
    </div>
  );
}
