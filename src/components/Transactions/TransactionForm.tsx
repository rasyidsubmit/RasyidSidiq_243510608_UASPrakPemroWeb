import { useState } from 'react';
import type { FormEvent } from 'react';
import { Input } from '../UI/Input';
import { Select } from '../UI/Select';
import { Button } from '../UI/Button';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type Category,
  type Transaction,
  type TransactionDraft,
  type TransactionType,
} from '../../types/transaction';
import { todayISODate } from '../../utils/formatCurrency';

interface TransactionFormProps {
  initialValue?: Transaction;
  onSubmit: (draft: TransactionDraft) => void;
  onCancel: () => void;
}

type FormErrors = Partial<Record<'amount' | 'category' | 'date', string>>;

/** Shared create/edit form: switches its category list based on the selected type. */
export function TransactionForm({
  initialValue,
  onSubmit,
  onCancel,
}: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>(initialValue?.type ?? 'expense');
  const [amount, setAmount] = useState(
    initialValue ? String(initialValue.amount) : '',
  );
  const [category, setCategory] = useState<Category | ''>(
    initialValue?.category ?? '',
  );
  const [date, setDate] = useState(initialValue?.date ?? todayISODate());
  const [note, setNote] = useState(initialValue?.note ?? '');
  const [errors, setErrors] = useState<FormErrors>({});

  const categoryOptions = (type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(
    (item) => ({ value: item, label: item }),
  );

  function handleTypeChange(nextType: TransactionType) {
    setType(nextType);
    setCategory('');
  }

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    const numericAmount = Number(amount);

    if (!amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = 'Masukkan nominal yang valid (lebih dari 0)';
    }
    if (!category) {
      nextErrors.category = 'Pilih kategori';
    }
    if (!date) {
      nextErrors.date = 'Pilih tanggal';
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      type,
      amount: Number(amount),
      category: category as Category,
      date,
      note: note.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="neu-inset flex rounded-xl p-1">
        {(['expense', 'income'] as const).map((option) => (
          <button
            type="button"
            key={option}
            onClick={() => handleTypeChange(option)}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${
              type === option
                ? option === 'income'
                  ? 'bg-income-500 text-white shadow-sm'
                  : 'bg-expense-500 text-white shadow-sm'
                : 'text-[var(--text-muted)]'
            }`}
          >
            {option === 'income' ? 'Pemasukan' : 'Pengeluaran'}
          </button>
        ))}
      </div>

      <Input
        id="amount"
        label="Nominal (Rp)"
        type="number"
        inputMode="numeric"
        min={0}
        placeholder="cth. 50000"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        error={errors.amount}
      />

      <Select
        id="category"
        label="Kategori"
        value={category}
        onChange={(event) => setCategory(event.target.value as Category)}
        options={[{ value: '', label: 'Pilih kategori' }, ...categoryOptions]}
        error={errors.category}
      />

      <Input
        id="date"
        label="Tanggal"
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
        error={errors.date}
      />

      <Input
        id="note"
        label="Catatan (opsional)"
        type="text"
        placeholder="cth. Makan siang bersama tim"
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />

      <div className="mt-2 flex justify-end gap-3">
        <Button type="button" variant="neutral" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit" variant="primary">
          {initialValue ? 'Simpan Perubahan' : 'Tambah Transaksi'}
        </Button>
      </div>
    </form>
  );
}
