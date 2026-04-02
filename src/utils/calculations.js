const sortByDateAsc = (transactions) =>
  [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))

const getLatestDate = (transactions) => {
  if (!transactions.length) {
    return new Date()
  }

  return transactions.reduce((latest, transaction) => {
    const candidate = new Date(transaction.date)
    return candidate > latest ? candidate : latest
  }, new Date(transactions[0].date))
}

const isSameMonth = (date, target) =>
  date.getFullYear() === target.getFullYear() &&
  date.getMonth() === target.getMonth()

const getMonthStart = (date) => new Date(date.getFullYear(), date.getMonth(), 1)

const getMonthKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`

export const getTotalIncome = (transactions) =>
  transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0)

export const getTotalExpenses = (transactions) =>
  transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0)

export const getTotalBalance = (transactions) =>
  getTotalIncome(transactions) - getTotalExpenses(transactions)

export const getSummary = (transactions) => ({
  totalBalance: getTotalBalance(transactions),
  totalIncome: getTotalIncome(transactions),
  totalExpenses: getTotalExpenses(transactions),
})

export const getFilteredTransactions = (transactions, filters) => {
  const searchValue = filters.search.trim().toLowerCase()

  const filtered = transactions.filter((transaction) => {
    const matchesSearch =
      !searchValue ||
      transaction.title.toLowerCase().includes(searchValue) ||
      transaction.notes.toLowerCase().includes(searchValue)
    const matchesType =
      filters.type === 'all' || transaction.type === filters.type
    const matchesCategory =
      filters.category === 'all' || transaction.category === filters.category

    return matchesSearch && matchesType && matchesCategory
  })

  const sorters = {
    newest: (a, b) => new Date(b.date) - new Date(a.date),
    oldest: (a, b) => new Date(a.date) - new Date(b.date),
    amountHigh: (a, b) => Number(b.amount) - Number(a.amount),
    amountLow: (a, b) => Number(a.amount) - Number(b.amount),
  }

  return filtered.sort(sorters[filters.sort] ?? sorters.newest)
}

export const getBalanceTrend = (transactions, days = 30) => {
  const latestDate = getLatestDate(transactions)
  const startDate = new Date(latestDate)
  startDate.setDate(startDate.getDate() - (days - 1))

  const dailyNet = transactions.reduce((map, transaction) => {
    const key = transaction.date
    const delta =
      transaction.type === 'income'
        ? Number(transaction.amount)
        : -Number(transaction.amount)
    map.set(key, (map.get(key) ?? 0) + delta)
    return map
  }, new Map())

  const openingBalance = transactions.reduce((sum, transaction) => {
    const transactionDate = new Date(transaction.date)
    if (transactionDate < startDate) {
      return (
        sum +
        (transaction.type === 'income'
          ? Number(transaction.amount)
          : -Number(transaction.amount))
      )
    }

    return sum
  }, 0)

  let runningBalance = openingBalance
  const series = []

  for (let index = 0; index < days; index += 1) {
    const current = new Date(startDate)
    current.setDate(startDate.getDate() + index)
    const key = current.toISOString().slice(0, 10)
    runningBalance += dailyNet.get(key) ?? 0
    series.push({
      date: key,
      balance: runningBalance,
    })
  }

  return series
}

export const getSpendingByCategory = (transactions) => {
  const latestDate = getLatestDate(transactions)
  const monthlyExpenses = transactions.filter((transaction) => {
    const date = new Date(transaction.date)
    return transaction.type === 'expense' && isSameMonth(date, latestDate)
  })

  const totals = monthlyExpenses.reduce((map, transaction) => {
    map.set(
      transaction.category,
      (map.get(transaction.category) ?? 0) + Number(transaction.amount),
    )
    return map
  }, new Map())

  const totalExpense = [...totals.values()].reduce((sum, value) => sum + value, 0)

  return [...totals.entries()]
    .map(([category, total]) => ({
      category,
      total,
      percent: totalExpense ? (total / totalExpense) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total)
}

export const getMonthlyComparison = (transactions, months = 6) => {
  const latestDate = getLatestDate(transactions)
  const monthsData = []

  for (let offset = months - 1; offset >= 0; offset -= 1) {
    const monthDate = new Date(latestDate.getFullYear(), latestDate.getMonth() - offset, 1)
    const monthKey = getMonthKey(monthDate)
    monthsData.push({
      month: monthKey,
      income: 0,
      expenses: 0,
    })
  }

  const lookup = new Map(monthsData.map((entry) => [entry.month, entry]))

  transactions.forEach((transaction) => {
    const entry = lookup.get(getMonthKey(new Date(transaction.date)))
    if (!entry) return

    if (transaction.type === 'income') {
      entry.income += Number(transaction.amount)
    } else {
      entry.expenses += Number(transaction.amount)
    }
  })

  return monthsData
}

export const getInsights = (transactions) => {
  const latestDate = getLatestDate(transactions)
  const currentMonthStart = getMonthStart(latestDate)
  const previousMonthStart = new Date(
    latestDate.getFullYear(),
    latestDate.getMonth() - 1,
    1,
  )

  const currentMonthTransactions = transactions.filter((transaction) =>
    isSameMonth(new Date(transaction.date), currentMonthStart),
  )

  const previousMonthTransactions = transactions.filter((transaction) =>
    isSameMonth(new Date(transaction.date), previousMonthStart),
  )

  const currentMonthIncome = getTotalIncome(currentMonthTransactions)
  const currentMonthExpenses = getTotalExpenses(currentMonthTransactions)
  const previousMonthExpenses = getTotalExpenses(previousMonthTransactions)
  const spendingByCategory = getSpendingByCategory(transactions)
  const expenseDays = new Set(
    currentMonthTransactions
      .filter((transaction) => transaction.type === 'expense')
      .map((transaction) => transaction.date),
  )

  return {
    topCategory: spendingByCategory[0] ?? { category: 'N/A', total: 0 },
    monthlyChange: previousMonthExpenses
      ? ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) *
        100
      : 0,
    savingsRate: currentMonthIncome
      ? ((currentMonthIncome - currentMonthExpenses) / currentMonthIncome) * 100
      : 0,
    avgDailySpend: expenseDays.size ? currentMonthExpenses / expenseDays.size : 0,
  }
}

export { getLatestDate, sortByDateAsc }
