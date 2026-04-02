import { useMemo, useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { AddTransactionModal } from '../components/transactions/AddTransactionModal'
import { TransactionFilters } from '../components/transactions/TransactionFilters'
import { TransactionTable } from '../components/transactions/TransactionTable'
import { Button } from '../components/ui/Button'
import { useFinanceStore } from '../store/useFinanceStore'
import { getFilteredTransactions } from '../utils/calculations'
import { exportToCSV } from '../utils/export'

export function Transactions() {
  const role = useFinanceStore((state) => state.role)
  const transactions = useFinanceStore((state) => state.transactions)
  const filters = useFinanceStore((state) => state.filters)
  const setFilter = useFinanceStore((state) => state.setFilter)
  const resetFilters = useFinanceStore((state) => state.resetFilters)
  const addTransaction = useFinanceStore((state) => state.addTransaction)
  const editTransaction = useFinanceStore((state) => state.editTransaction)
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction)

  const [isModalOpen, setModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const filteredTransactions = useMemo(
    () => getFilteredTransactions(transactions, filters),
    [transactions, filters],
  )
  const totalTransactions = transactions.length

  const canManage = role === 'Admin'

  const handleSave = (payload) => {
    if (editingTransaction) {
      editTransaction(editingTransaction.id, payload)
      setEditingTransaction(null)
      return
    }

    addTransaction(payload)
  }

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction)
    setModalOpen(true)
  }

  const handleDelete = (id) => {
    deleteTransaction(id)
  }

  const handleClose = () => {
    setEditingTransaction(null)
    setModalOpen(false)
  }

  return (
    <div className="page-content">
      <section className="page-header page-header-row">
        <div>
          <p className="eyebrow">Transactions</p>
          <h1>Transactions</h1>
          <p className="page-subtitle">
            {filteredTransactions.length} of {totalTransactions} transactions
          </p>
        </div>

        {canManage ? (
          <div className="header-actions">
            <Button
              variant="secondary"
              onClick={() => exportToCSV(filteredTransactions)}
            >
              <Download size={16} />
              Export CSV
            </Button>
            <Button onClick={() => setModalOpen(true)}>
              <Plus size={16} />
              Add
            </Button>
          </div>
        ) : null}
      </section>

      <TransactionFilters filters={filters} onChange={setFilter} />
      <TransactionTable
        canManage={canManage}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onResetFilters={resetFilters}
        transactions={filteredTransactions}
      />

      {canManage ? (
        <AddTransactionModal
          isOpen={isModalOpen}
          onClose={handleClose}
          onSave={handleSave}
          transaction={editingTransaction}
        />
      ) : null}
    </div>
  )
}
