import { ThemeToggle } from './ThemeToggle';

/** Top-of-page header: brand mark, name, tagline, and the theme switch. */
export function Header() {
  return (
    <header className="flex items-center justify-between py-6 sm:py-8">
      <div className="flex items-center gap-3">
        <div className="neu-raised-sm flex h-12 w-12 items-center justify-center rounded-2xl p-2">
          <img src="/logo.png" alt="Vitta" className="h-full w-full object-contain" />
        </div>
        <div>
          <h1 className="font-[var(--font-display)] text-xl font-bold tracking-tight text-[var(--text-primary)]">
            Vitta
          </h1>
          <p className="text-xs text-[var(--text-muted)]">Simple Personal Finance</p>
        </div>
      </div>
      <ThemeToggle />
    </header>
  );
}
