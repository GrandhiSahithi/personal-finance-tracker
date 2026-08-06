export function filterTransactions(transactions, filters) {
  return transactions.filter((transaction) => {
    const matchesType = filters.type === 'all' || transaction.type === filters.type
    const matchesCategory = filters.category === 'all' || transaction.category === filters.category
    const matchesStart = !filters.startDate || transaction.date >= filters.startDate
    const matchesEnd = !filters.endDate || transaction.date <= filters.endDate
    return matchesType && matchesCategory && matchesStart && matchesEnd
  })
}
