import { ALL_CATEGORIES } from '../constants/categories'

export default function TransactionFilters({ filters, onChange, onClear }) {
  return (
    <section className="panel filters-panel">
      <div className="section-heading"><div><span className="eyebrow">Narrow results</span><h2>Filters</h2></div><button className="text-button" onClick={onClear}>Reset all</button></div>
      <div className="filter-grid">
        <label>Type<select value={filters.type} onChange={(e) => onChange('type', e.target.value)}><option value="all">All types</option><option value="income">Income</option><option value="expense">Expense</option></select></label>
        <label>Category<select value={filters.category} onChange={(e) => onChange('category', e.target.value)}><option value="all">All categories</option>{ALL_CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label>From<input type="date" value={filters.startDate} onChange={(e) => onChange('startDate', e.target.value)} /></label>
        <label>To<input type="date" min={filters.startDate} value={filters.endDate} onChange={(e) => onChange('endDate', e.target.value)} /></label>
      </div>
    </section>
  )
}
