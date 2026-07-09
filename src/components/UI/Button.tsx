import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'neutral' | 'danger' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-gradient-to-br from-primary-600 to-primary-500 text-white shadow-[4px_4px_10px_var(--shadow-dark)] hover:brightness-110 active:brightness-95',
  neutral: 'neu-raised-sm neu-pressable text-[var(--text-primary)]',
  danger: 'neu-raised-sm neu-pressable text-expense-600',
  ghost: 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
};

/** Base action element used across the app: forms, toolbars, list rows. */
export function Button({
  children,
  variant = 'neutral',
  icon,
  fullWidth = false,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
