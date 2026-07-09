import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

/** Inset neumorphic select, used for category/type pickers and filters. */
export function Select({
  label,
  error,
  options,
  id,
  className = '',
  ...rest
}: SelectProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm" htmlFor={id}>
      {label && (
        <span className="font-medium text-[var(--text-primary)]">{label}</span>
      )}
      <select
        id={id}
        className={`neu-inset w-full appearance-none rounded-xl border border-transparent bg-[right_1rem_center] bg-no-repeat px-4 py-2.5 text-[var(--text-primary)] outline-none transition focus:border-primary-400 ${error ? 'border-expense-500' : ''} ${className}`}
        
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-expense-600">{error}</span>}
    </label>
  );
}
