import type { Transaction } from '../../types/transaction';
import { TransactionItem } from './TransactionItem';
import { EmptyState } from '../UI/EmptyState';

interface TransactionListProps {
  transactions: Transaction[];
  hasAnyTransactions: boolean;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

/** Renders the filtered transaction list, or an appropriate empty state. */
export function TransactionList({
  transactions,
  hasAnyTransactions,
  onEdit,
  onDelete,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return hasAnyTransactions ? (
      <EmptyState
        title="Tidak ada transaksi ditemukan"
        description="Coba ubah kata kunci pencarian atau filter yang digunakan."
      />
    ) : (
      <EmptyState
        title="Belum ada transaksi"
        description="Mulai catat pemasukan dan pengeluaranmu dengan menekan tombol Tambah Transaksi."
      />
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
