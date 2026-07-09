import { useState } from 'react';
import { Header } from './components/Layout/Header';
import { BalanceOverview } from './components/Dashboard/BalanceOverview';
import { SearchFilterBar } from './components/Transactions/SearchFilterBar';
import { TransactionList } from './components/Transactions/TransactionList';
import { TransactionModal } from './components/Transactions/TransactionModal';
import { ConfirmDialog } from './components/UI/ConfirmDialog';
import { useTransactions } from './hooks/useTransactions';
import type { Transaction, TransactionDraft } from './types/transaction';

function App() {
  const {
    transactions,
    filteredTransactions,
    filters,
    summary,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setSearch,
    setTypeFilter,
    setCategoryFilter,
  } = useTransactions();

  const [isFormOpen, setFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(
    null,
  );
  const [pendingDelete, setPendingDelete] = useState<Transaction | null>(null);

  function openCreateForm() {
    setEditingTransaction(null);
    setFormOpen(true);
  }

  function openEditForm(transaction: Transaction) {
    setEditingTransaction(transaction);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingTransaction(null);
  }

  function handleSubmit(draft: TransactionDraft) {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, draft);
    } else {
      addTransaction(draft);
    }
    closeForm();
  }

  function confirmDelete() {
    if (pendingDelete) {
      deleteTransaction(pendingDelete.id);
      setPendingDelete(null);
    }
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pb-16 sm:px-6">
        <Header />

        <BalanceOverview summary={summary} />

        <SearchFilterBar
          filters={filters}
          onSearchChange={setSearch}
          onTypeChange={setTypeFilter}
          onCategoryChange={setCategoryFilter}
          onAddClick={openCreateForm}
        />

        <TransactionList
          transactions={filteredTransactions}
          hasAnyTransactions={transactions.length > 0}
          onEdit={openEditForm}
          onDelete={setPendingDelete}
        />

        <footer className="pt-6 text-center text-xs text-[var(--text-muted)]">
          Vitta — data tersimpan di perangkatmu sendiri (localStorage), bukan di server.
        </footer>
      </div>

      <TransactionModal
        open={isFormOpen}
        editingTransaction={editingTransaction}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Hapus transaksi?"
        description={
          pendingDelete
            ? `Transaksi "${pendingDelete.category}" senilai transaksi ini akan dihapus permanen dan tidak bisa dikembalikan.`
            : ''
        }
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

export default App;
