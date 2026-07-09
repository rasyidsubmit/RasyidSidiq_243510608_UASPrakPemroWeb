import type { Transaction } from '../../types/transaction';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

/** One row in the transaction list: category, date, note, amount, and actions. */
export function TransactionItem({
  transaction,
  onEdit,
  onDelete,
}: TransactionItemProps) {
  const isIncome = transaction.type === 'income';

  return (
    <li className="neu-raised-sm flex items-center justify-between gap-3 rounded-2xl p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${
            isIncome ? 'bg-income-100/70 text-income-600' : 'bg-expense-100/70 text-expense-600'
          }`}
        >
          {isIncome ? '↓' : '↑'}
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium text-[var(--text-primary)]">
            {transaction.category}
          </p>
          <p className="truncate text-xs text-[var(--text-muted)]">
            {formatDate(transaction.date)}
            {transaction.note ? ` · ${transaction.note}` : ''}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <p
          className={`font-[var(--font-display)] font-semibold ${
            isIncome ? 'text-income-600' : 'text-expense-600'
          }`}
        >
          {isIncome ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </p>
        <div className="flex gap-1.5">
          <button
            onClick={() => onEdit(transaction)}
            aria-label={`Edit transaksi ${transaction.category}`}
            className="neu-raised-sm neu-pressable flex h-8 w-8 items-center justify-center rounded-full text-sm text-[var(--text-muted)]"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(transaction)}
            aria-label={`Hapus transaksi ${transaction.category}`}
            className="neu-raised-sm neu-pressable flex h-8 w-8 items-center justify-center rounded-full text-sm text-expense-600"
          >
            🗑️
          </button>
        </div>
      </div>
    </li>
  );
}
