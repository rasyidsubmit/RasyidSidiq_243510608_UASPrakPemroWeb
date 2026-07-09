import { formatCurrency } from '../../utils/formatCurrency';
import type { Summary } from '../../types/transaction';


interface BalanceOverviewProps {
  summary: Summary;
}

/**
 * The dashboard's signature moment: a large neumorphic hero card showing
 * total balance, watermarked with the brand's "V" mark, flanked by two
 * compact stat cards for income and expense.
 */
export function BalanceOverview({ summary }: BalanceOverviewProps) {
  const isNegative = summary.totalBalance < 0;

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <div className="neu-raised relative col-span-1 overflow-hidden rounded-3xl p-6 sm:col-span-3 sm:p-8">
        <div
          className="pointer-events-none absolute -right-70 -top-65 h-52 w-52 bg-primary-500/10 sm:h-180 sm:w-180"
          style={{
            maskImage: 'url(/logo.png)',
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'center',
            WebkitMaskImage: 'url(/logo.png)',
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
          }}
        />
        <p className="text-sm font-medium text-[var(--text-muted)]">Total Balance</p>
        <p
          className={`mt-2 font-[var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl ${
            isNegative ? 'text-expense-600' : 'text-[var(--text-primary)]'
          }`}
        >
          {formatCurrency(summary.totalBalance)}
        </p>
        <p className="relative mt-1 text-xs text-[var(--text-muted)]">
          Dihitung otomatis dari seluruh transaksi
        </p>
      </div>

      <StatCard
        label="Pemasukan"
        value={summary.totalIncome}
        tone="income"
        icon="↓"
      />
      <StatCard
        label="Pengeluaran"
        value={summary.totalExpense}
        tone="expense"
        icon="↑"
      />
      <div className="neu-raised-sm hidden items-center justify-center rounded-3xl p-6 text-center sm:flex">
        <p className="text-sm text-[var(--text-muted)]">
          {summary.totalIncome + summary.totalExpense === 0
            ? 'Belum ada transaksi tercatat.'
            : `${summary.totalIncome > summary.totalExpense ? 'Kondisi keuangan sehat 🌱' : 'Pengeluaran melebihi pemasukan ⚠️'}`}
        </p>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  tone,
  icon,
}: {
  label: string;
  value: number;
  tone: 'income' | 'expense';
  icon: string;
}) {
  const toneClasses =
    tone === 'income'
      ? 'text-income-600 bg-income-100/60'
      : 'text-expense-600 bg-expense-100/60';

  return (
    <div className="neu-raised-sm rounded-3xl p-6">
      <div className="flex items-center gap-3">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full text-base font-bold ${toneClasses}`}
        >
          {icon}
        </span>
        <p className="text-sm font-medium text-[var(--text-muted)]">{label}</p>
      </div>
      <p className="mt-3 font-[var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
        {formatCurrency(value)}
      </p>
    </div>
  );
}
