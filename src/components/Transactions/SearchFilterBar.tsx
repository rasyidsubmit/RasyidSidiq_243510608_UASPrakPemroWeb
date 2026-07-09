import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type Category,
  type TransactionFilters,
  type TransactionType,
} from '../../types/transaction';
import { Input } from '../UI/Input';
import { Select } from '../UI/Select';
import { Button } from '../UI/Button';

interface SearchFilterBarProps {
  filters: TransactionFilters;
  onSearchChange: (search: string) => void;
  onTypeChange: (type: TransactionType | 'all') => void;
  onCategoryChange: (category: Category | 'all') => void;
  onAddClick: () => void;
}

/** Search box, type filter, category filter, and the primary "add" action. */
export function SearchFilterBar({
  filters,
  onSearchChange,
  onTypeChange,
  onCategoryChange,
  onAddClick,
}: SearchFilterBarProps) {
  const categoryPool =
    filters.type === 'income'
      ? INCOME_CATEGORIES
      : filters.type === 'expense'
        ? EXPENSE_CATEGORIES
        : [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

  const uniqueCategories = Array.from(new Set(categoryPool));

  return (
    <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="grid flex-1 gap-3 sm:grid-cols-3">
        <Input
          id="search"
          placeholder="Cari catatan atau kategori..."
          value={filters.search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <Select
          id="type-filter"
          value={filters.type}
          onChange={(event) =>
            onTypeChange(event.target.value as TransactionType | 'all')
          }
          options={[
            { value: 'all', label: 'Semua Tipe' },
            { value: 'income', label: 'Pemasukan' },
            { value: 'expense', label: 'Pengeluaran' },
          ]}
        />
        <Select
          id="category-filter"
          value={filters.category}
          onChange={(event) =>
            onCategoryChange(event.target.value as Category | 'all')
          }
          options={[
            { value: 'all', label: 'Semua Kategori' },
            ...uniqueCategories.map((category) => ({
              value: category,
              label: category,
            })),
          ]}
        />
      </div>
      <Button variant="primary" onClick={onAddClick} className="sm:w-auto">
        + Tambah Transaksi
      </Button>
    </section>
  );
}
