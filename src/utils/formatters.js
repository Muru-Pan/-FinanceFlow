export const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const compactCurrencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
})

export const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: '2-digit',
})

export const formatCurrency = (value) => currencyFormatter.format(value ?? 0)

export const formatCompactCurrency = (value) =>
  compactCurrencyFormatter.format(value ?? 0)

export const formatSignedCurrency = (value) =>
  `${value >= 0 ? '+' : '-'}${formatCurrency(Math.abs(value))}`

export const formatDate = (value) => dateFormatter.format(new Date(value))

export const formatMonth = (value) => monthFormatter.format(new Date(value))

export const formatPercentage = (value) => `${(value ?? 0).toFixed(1)}%`
