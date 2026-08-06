export function validateTransaction(transaction, currentBalance) {
  if (!Number.isFinite(transaction.amount) || transaction.amount <= 0) return 'Amount must be a positive number.'
  if (!transaction.category) return 'Please select a category.'
  if (!transaction.date) return 'Please select a date.'
  if (transaction.date > new Date().toISOString().slice(0, 10)) return 'Transaction date cannot be in the future.'
  if (transaction.type === 'expense' && transaction.amount > currentBalance) {
    return `Insufficient balance. You currently have $${currentBalance.toFixed(2)} available.`
  }
  return ''
}
