import { useState } from 'react'
import { TransactionRow } from './TransactionRow'
import { Button } from '../ui/Button'
import { DeleteConfirmModal } from '../ui/DeleteConfirmModal'

export function TransactionTable({
  canManage,
  onDelete,
  onEdit,
  onResetFilters,
  transactions,
}) {
  const [pendingDelete, setPendingDelete] = useState(null)

  const handleDeleteClick = (transaction) => {
    setPendingDelete(transaction)
  }

  const handleCancelDelete = () => {
    setPendingDelete(null)
  }

  const handleConfirmDelete = () => {
    if (!pendingDelete) return

    onDelete(pendingDelete.id)
    setPendingDelete(null)
  }

  if (!transactions.length) {
    return (
      <section className="card empty-state">
        <p className="empty-title">No transactions match your filters</p>
        <p className="empty-copy">Try clearing the search or resetting the active filter set.</p>
        <Button variant="secondary" onClick={onResetFilters}>
          Reset Filters
        </Button>
      </section>
    )
  }

  return (
    <>
      <section className="card table-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title / Notes</th>
                <th>Date</th>
                <th>Category</th>
                <th className="amount-cell">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  canManage={canManage}
                  onDelete={handleDeleteClick}
                  onEdit={onEdit}
                  transaction={transaction}
                />
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <DeleteConfirmModal
        transaction={pendingDelete}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}
