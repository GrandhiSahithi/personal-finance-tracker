import { memo } from 'react'
import { formatCurrency, formatDate } from '../utils/formatters'

function TransactionItem({ transaction, onDelete }) {
  const isIncome = transaction.type === 'income'
  return (
    <li className="transaction-item">
      <div className={`transaction-icon ${transaction.type}`} aria-hidden="true">{isIncome ? '↗' : '↘'}</div>
      <div className="transaction-info"><strong>{transaction.category}</strong><span>{formatDate(transaction.date)} · {transaction.type}</span></div>
      <strong className={`transaction-amount ${transaction.type}`}>{isIncome ? '+' : '−'}{formatCurrency(transaction.amount)}</strong>
      <button className="delete-button" onClick={() => onDelete(transaction.id)} aria-label={`Delete ${transaction.category} transaction`}>×</button>
    </li>
  )
}

export default memo(TransactionItem)
