import { create } from 'zustand'
import { mockTransactions } from '../data/mockTransactions'
import {
  getBalanceTrend,
  getFilteredTransactions,
  getInsights,
  getMonthlyComparison,
  getSpendingByCategory,
  getSummary,
} from '../utils/calculations'
import {
  applyTheme,
  loadTheme,
  loadTransactions,
  saveTheme,
  saveTransactions,
} from '../utils/localStorage'

const defaultFilters = {
  search: '',
  type: 'all',
  category: 'all',
  sort: 'newest',
}

export const useFinanceStore = create((set, get) => ({
  transactions: [],
  role: 'Admin',
  theme: 'dark',
  filters: defaultFilters,
  hydrated: false,

  hydrate: () => {
    if (get().hydrated) return
    const stored = loadTransactions()
    set({
      transactions: stored ?? mockTransactions,
      hydrated: true,
    })
  },

  setRole: (role) => set({ role }),
  initializeTheme: () => {
    const theme = loadTheme()
    applyTheme(theme)
    set({ theme })
  },
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    saveTheme(next)
    set({ theme: next })
  },
  setFilter: (key, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
      },
    })),
  resetFilters: () => set({ filters: defaultFilters }),

  addTransaction: (transaction) => {
    const next = [
      ...get().transactions,
      { ...transaction, id: `txn_${Date.now()}` },
    ]
    saveTransactions(next)
    set({ transactions: next })
  },

  editTransaction: (id, updates) => {
    const next = get().transactions.map((transaction) =>
      transaction.id === id ? { ...transaction, ...updates } : transaction,
    )
    saveTransactions(next)
    set({ transactions: next })
  },

  deleteTransaction: (id) => {
    const next = get().transactions.filter((transaction) => transaction.id !== id)
    saveTransactions(next)
    set({ transactions: next })
  },

  getFiltered: () => getFilteredTransactions(get().transactions, get().filters),
  getSummary: () => getSummary(get().transactions),
  getBalanceTrend: () => getBalanceTrend(get().transactions, 30),
  getSpendingByCategory: () => getSpendingByCategory(get().transactions),
  getMonthlyComparison: () => getMonthlyComparison(get().transactions, 6),
  getInsights: () => getInsights(get().transactions),
}))
