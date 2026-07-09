import { useMemo, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '../utils/id';
import type {
  Summary,
  Transaction,
  TransactionDraft,
  TransactionFilters,
} from '../types/transaction';

const STORAGE_KEY = 'vitta:transactions';

const DEFAULT_FILTERS: TransactionFilters = {
  search: '',
  type: 'all',
  category: 'all',
};

/**
 * Owns the full lifecycle of transactions: persistence, CRUD operations,
 * search/filter state, and the derived summary (balance/income/expense).
 * Kept as a single hook so any component can plug in without prop drilling.
 */
export function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    STORAGE_KEY,
    [],
  );
  const [filters, setFilters] = useState<TransactionFilters>(DEFAULT_FILTERS);

  function addTransaction(draft: TransactionDraft) {
    const newTransaction: Transaction = {
      ...draft,
      id: generateId(),
      createdAt: Date.now(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  }

  function updateTransaction(id: string, draft: TransactionDraft) {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === id ? { ...transaction, ...draft } : transaction,
      ),
    );
  }

  function deleteTransaction(id: string) {
    setTransactions((prev) => prev.filter((transaction) => transaction.id !== id));
  }

  function setSearch(search: string) {
    setFilters((prev) => ({ ...prev, search }));
  }

  function setTypeFilter(type: TransactionFilters['type']) {
    setFilters((prev) => ({
      ...prev,
      type,
      // Reset category when switching type so stale category filters
      // (e.g. an expense category while viewing income) can't hide everything.
      category: 'all',
    }));
  }

  function setCategoryFilter(category: TransactionFilters['category']) {
    setFilters((prev) => ({ ...prev, category }));
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  const filteredTransactions = useMemo(() => {
    const term = filters.search.trim().toLowerCase();

    return transactions
      .filter((transaction) => {
        const matchesType =
          filters.type === 'all' || transaction.type === filters.type;
        const matchesCategory =
          filters.category === 'all' || transaction.category === filters.category;
        const matchesSearch =
          term.length === 0 ||
          transaction.note.toLowerCase().includes(term) ||
          transaction.category.toLowerCase().includes(term);

        return matchesType && matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (a.date === b.date) return b.createdAt - a.createdAt;
        return a.date < b.date ? 1 : -1;
      });
  }, [transactions, filters]);

  const summary: Summary = useMemo(() => {
    const totalIncome = transactions
      .filter((transaction) => transaction.type === 'income')
      .reduce((sum, transaction) => sum + transaction.amount, 0);
    const totalExpense = transactions
      .filter((transaction) => transaction.type === 'expense')
      .reduce((sum, transaction) => sum + transaction.amount, 0);

    return {
      totalIncome,
      totalExpense,
      totalBalance: totalIncome - totalExpense,
    };
  }, [transactions]);

  return {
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
    resetFilters,
  };
}
