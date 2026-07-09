export type TransactionType = 'income' | 'expense';

export const INCOME_CATEGORIES = [
  'Gaji',
  'Bonus',
  'Investasi',
  'Hadiah',
  'Lainnya',
] as const;

export const EXPENSE_CATEGORIES = [
  'Makanan',
  'Transportasi',
  'Belanja',
  'Tagihan',
  'Hiburan',
  'Kesehatan',
  'Pendidikan',
  'Lainnya',
] as const;

export type IncomeCategory = (typeof INCOME_CATEGORIES)[number];
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];
export type Category = IncomeCategory | ExpenseCategory;

/** A single financial transaction recorded by the user. */
export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  date: string; // ISO date string, e.g. "2026-07-09"
  note: string;
  createdAt: number; // epoch ms, used for stable default sorting
}

/** Shape used by the create/edit form, before an id is assigned. */
export type TransactionDraft = Omit<Transaction, 'id' | 'createdAt'>;

export interface TransactionFilters {
  search: string;
  type: TransactionType | 'all';
  category: Category | 'all';
}

export interface Summary {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}
