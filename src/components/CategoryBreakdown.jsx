import { formatCurrency } from '../utils/formatters'

export default function CategoryBreakdown({ categories, totalExpenses }) {
  return (
    <section className="panel breakdown-panel">
      <div className="section-heading"><div><span className="eyebrow">Expense view</span><h2>By category</h2></div></div>
      {categories.length ? (
        <ul className="category-list">
          {categories.map(({ category, amount }) => {
            const percent = totalExpenses ? Math.round((amount / totalExpenses) * 100) : 0
            return <li key={category}><div><strong>{category}</strong><span>{formatCurrency(amount)}</span></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><small>{percent}% of expenses</small></li>
          })}
        </ul>
      ) : <div className="empty-state compact"><p>Expense categories will appear here.</p></div>}
    </section>
  )
}
