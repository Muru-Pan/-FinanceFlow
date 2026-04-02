import { useEffect, useState } from 'react'
import { categories } from '../../utils/constants'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

const initialForm = {
  title: '',
  notes: '',
  amount: '',
  type: 'expense',
  category: 'Housing',
  date: '2026-03-28',
}

export function AddTransactionModal({ isOpen, onClose, onSave, transaction }) {
  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    if (transaction) {
      setForm({
        title: transaction.title,
        notes: transaction.notes,
        amount: String(transaction.amount),
        type: transaction.type,
        category: transaction.category,
        date: transaction.date,
      })
      return
    }

    setForm(initialForm)
  }, [transaction, isOpen])

  const handleChange = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const normalized = {
      ...form,
      title: form.title.trim(),
      notes: form.notes.trim(),
      amount: Number(form.amount),
    }

    if (!normalized.title || normalized.title.length > 50 || normalized.amount <= 0 || !normalized.date) {
      return
    }

    onSave(normalized)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={transaction ? 'Edit Transaction' : 'Add Transaction'}
    >
      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="modal-heading">
          <p className="eyebrow">{transaction ? 'Edit' : 'Create'} transaction</p>
          <h2>{transaction ? 'Update entry details' : 'Add a new transaction'}</h2>
        </div>

        <label>
          <span>Title</span>
          <input
            maxLength={50}
            required
            type="text"
            value={form.title}
            onChange={(event) => handleChange('title', event.target.value)}
          />
        </label>

        <label>
          <span>Notes</span>
          <input
            type="text"
            value={form.notes}
            onChange={(event) => handleChange('notes', event.target.value)}
          />
        </label>

        <div className="form-grid">
          <label>
            <span>Amount</span>
            <input
              min="0.01"
              required
              step="0.01"
              type="number"
              value={form.amount}
              onChange={(event) => handleChange('amount', event.target.value)}
            />
          </label>

          <label>
            <span>Type</span>
            <select value={form.type} onChange={(event) => handleChange('type', event.target.value)}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
        </div>

        <div className="form-grid">
          <label>
            <span>Category</span>
            <select
              value={form.category}
              onChange={(event) => handleChange('category', event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Date</span>
            <input
              required
              type="date"
              value={form.date}
              onChange={(event) => handleChange('date', event.target.value)}
            />
          </label>
        </div>

        <div className="modal-actions">
          <Button variant="ghost" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button className="full-width" type="submit">
            Save Transaction
          </Button>
        </div>
      </form>
    </Modal>
  )
}
