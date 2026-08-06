import CategoryBreakdown from './components/CategoryBreakdown'
import DashboardSummary from './components/DashboardSummary'
import TransactionFilters from './components/TransactionFilters'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import { useTransactions } from './hooks/useTransactions'
import './styles/app.css'

export default function App() {
  const tracker = useTransactions()
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="PocketPlan home"><span>P</span><div>PocketPlan<small>Personal finance tracker</small></div></a>
        <p>Your money, made clear.</p>
      </header>
      <main id="top">
        <section className="hero"><div><span className="eyebrow">Financial overview</span><h1>Know where your money goes.</h1><p>Record everyday activity, understand your spending, and keep your balance healthy.</p></div><div className="hero-mark" aria-hidden="true"><span>↓</span><span>↑</span></div></section>
        <DashboardSummary summary={tracker.summary} />
        <div className="workspace-grid">
          <div className="left-column"><TransactionForm onAdd={tracker.addTransaction} /><CategoryBreakdown categories={tracker.categoryBreakdown} totalExpenses={tracker.summary.expenses} /></div>
          <div className="right-column"><TransactionFilters filters={tracker.filters} onChange={tracker.updateFilters} onClear={tracker.clearFilters} /><TransactionList transactions={tracker.filteredTransactions} totalCount={tracker.transactions.length} onDelete={tracker.deleteTransaction} /></div>
        </div>
      </main>
      <footer>Built for clearer everyday money decisions.</footer>
    </div>
  )
}
