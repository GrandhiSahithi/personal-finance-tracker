import { formatCurrency } from '../utils/formatters'

const cards = [
  { key: 'income', label: 'Total income', icon: '↗', className: 'income' },
  { key: 'expenses', label: 'Total expenses', icon: '↘', className: 'expense' },
  { key: 'balance', label: 'Remaining balance', icon: '◎', className: 'balance' },
]

export default function DashboardSummary({ summary }) {
  return (
    <section className="summary-grid" aria-label="Financial summary">
      {cards.map((card) => (
        <article className={`summary-card ${card.className}`} key={card.key}>
          <div>
            <p>{card.label}</p>
            <strong>{formatCurrency(summary[card.key])}</strong>
          </div>
          <span aria-hidden="true">{card.icon}</span>
        </article>
      ))}
    </section>
  )
}
