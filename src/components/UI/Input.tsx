import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

/** Inset (pressed-in) neumorphic text input, used across every form field. */
export function Input({ label, error, id, className = '', ...rest }: InputProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm" htmlFor={id}>
      {label && (
        <span className="font-medium text-[var(--text-primary)]">{label}</span>
      )}
      <input
        id={id}
        className={`neu-inset w-full rounded-xl border border-transparent px-4 py-2.5 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-primary-400 ${error ? 'border-expense-500' : ''} ${className}`}
        {...rest}
      />
      {error && <span className="text-xs text-expense-600">{error}</span>}
    </label>
  );
}
