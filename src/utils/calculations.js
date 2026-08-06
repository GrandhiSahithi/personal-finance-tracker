export function calculateSummary(transactions) {
  return transactions.reduce(
    (summary, transaction) => {
      if (transaction.type === 'income') summary.income += transaction.amount
      else summary.expenses += transaction.amount
      summary.balance = summary.income - summary.expenses
      return summary
    },
    { income: 0, expenses: 0, balance: 0 },
  )
}

export function calculateCategoryBreakdown(transactions) {
  const totals = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((result, transaction) => {
      result[transaction.category] = (result[transaction.category] || 0) + transaction.amount
      return result
    }, {})

  return Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}
