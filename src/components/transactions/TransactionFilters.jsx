import { Search } from 'lucide-react'
import { categories } from '../../utils/constants'

export function TransactionFilters({ filters, onChange }) {
  return (
    <section className="card filter-bar">
      <label className="search-field">
        <Search size={16} />
        <input
          type="search"
          value={filters.search}
          placeholder="Search transactions..."
          onChange={(event) => onChange('search', event.target.value)}
        />
      </label>

      <select value={filters.type} onChange={(event) => onChange('type', event.target.value)}>
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        value={filters.category}
        onChange={(event) => onChange('category', event.target.value)}
      >
        <option value="all">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select value={filters.sort} onChange={(event) => onChange('sort', event.target.value)}>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="amountHigh">Amount High-Low</option>
        <option value="amountLow">Amount Low-High</option>
      </select>
    </section>
  )
}
