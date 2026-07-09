import { Modal } from '../UI/Modal';
import { TransactionForm } from './TransactionForm';
import type { Transaction, TransactionDraft } from '../../types/transaction';

interface TransactionModalProps {
  open: boolean;
  editingTransaction: Transaction | null;
  onClose: () => void;
  onSubmit: (draft: TransactionDraft) => void;
}

/** Presents the TransactionForm inside a Modal, for both create and edit flows. */
export function TransactionModal({
  open,
  editingTransaction,
  onClose,
  onSubmit,
}: TransactionModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi'}
    >
      <TransactionForm
        key={editingTransaction?.id ?? 'new'}
        initialValue={editingTransaction ?? undefined}
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </Modal>
  );
}
