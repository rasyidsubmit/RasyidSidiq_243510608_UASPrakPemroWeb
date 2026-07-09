import { useTheme } from '../../context/ThemeContext';

/** Neumorphic pill switch for toggling between light and dark mode. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label="Ganti tema terang/gelap"
      className="neu-raised-sm neu-pressable relative flex h-10 w-[72px] items-center rounded-full px-1"
    >
      <span
        className="neu-raised-sm flex h-8 w-8 items-center justify-center rounded-full text-sm transition-transform duration-300 ease-out"
        style={{
          transform: isDark ? 'translateX(32px)' : 'translateX(0px)',
        }}
      >
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}
