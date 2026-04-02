import { Pencil, Trash2, TrendingDown, TrendingUp } from 'lucide-react'
import { Badge } from '../ui/Badge'
import { formatDate, formatSignedCurrency } from '../../utils/formatters'

export function TransactionRow({ canManage, onDelete, onEdit, transaction }) {
  const isIncome = transaction.type === 'income'

  return (
    <tr className="transaction-row transaction-row-admin">
      <td>
        <div className="transaction-title-wrap">
          <div className={`transaction-type-icon ${isIncome ? 'income-chip' : 'expense-chip'}`}>
            {isIncome ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          </div>
          <div>
            <p className="transaction-title">{transaction.title}</p>
            <p className="transaction-note">{transaction.notes || 'No notes added'}</p>
          </div>
        </div>
      </td>
      <td>{formatDate(transaction.date)}</td>
      <td>
        <Badge category={transaction.category} />
      </td>
      <td className={`amount-cell ${isIncome ? 'amount-positive' : 'amount-negative'}`}>
        <span className="amount-value">
          {formatSignedCurrency(isIncome ? transaction.amount : -transaction.amount)}
        </span>
        {canManage ? (
          <div className="row-actions row-actions-floating" aria-label={`Actions for ${transaction.title}`}>
            <button
              className="icon-button subtle-icon action-icon"
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onEdit(transaction)
              }}
              aria-label={`Edit ${transaction.title}`}
            >
              <Pencil size={14} />
            </button>
            <button
              className="icon-button subtle-icon action-icon danger-icon"
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onDelete(transaction)
              }}
              aria-label={`Delete ${transaction.title}`}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ) : null}
      </td>
    </tr>
  )
}
