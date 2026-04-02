import { Trash2, X } from 'lucide-react'
import { formatSignedCurrency } from '../../utils/formatters'

export function DeleteConfirmModal({ onCancel, onConfirm, transaction }) {
  if (!transaction) return null

  const isIncome = transaction.type === 'income'

  return (
    <div className="delete-modal-backdrop" role="presentation" onClick={onCancel}>
      <div
        className="delete-modal-card"
        role="dialog"
        aria-modal="true"
        aria-label="Delete transaction"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delete-modal-header">
          <div className="delete-modal-title-wrap">
            <div className="delete-modal-icon">
              <Trash2 size={16} />
            </div>
            <h2>Delete transaction</h2>
          </div>
          <button
            type="button"
            className="icon-button subtle-icon delete-modal-close"
            onClick={onCancel}
            aria-label="Close delete confirmation"
          >
            <X size={16} />
          </button>
        </div>

        <div className="delete-modal-body">
          <p className="delete-modal-copy">
            Are you sure you want to delete this transaction?
          </p>
          <p className="delete-modal-transaction">
            <span>{transaction.title}</span>
            <span className={isIncome ? 'amount-positive' : 'amount-negative'}>
              {formatSignedCurrency(isIncome ? transaction.amount : -transaction.amount)}
            </span>
          </p>
          <p className="delete-modal-warning">This action cannot be undone.</p>

          <div className="delete-modal-actions">
            <button
              type="button"
              className="button button-secondary delete-modal-button"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="button"
              className="button delete-modal-button delete-modal-confirm"
              onClick={onConfirm}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
