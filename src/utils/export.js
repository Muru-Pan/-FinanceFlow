export const exportToCSV = (transactions) => {
  const headers = ['ID', 'Title', 'Notes', 'Amount', 'Type', 'Category', 'Date']
  const rows = transactions.map((transaction) => [
    transaction.id,
    transaction.title,
    transaction.notes,
    transaction.amount,
    transaction.type,
    transaction.category,
    transaction.date,
  ])

  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`)
        .join(','),
    )
    .join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = window.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'financeflow_transactions.csv'
  link.click()
  window.URL.revokeObjectURL(url)
}
