import TransactionItem from './TransactionItem'

export default function TransactionList({ transactions, totalCount, onDelete }) {
  return (
    <section className="panel list-panel">
      <div className="section-heading"><div><span className="eyebrow">Activity</span><h2>Transactions</h2></div><span className="count-badge">{transactions.length} of {totalCount}</span></div>
      {transactions.length ? (
        <ul className="transaction-list">{transactions.map((transaction) => <TransactionItem key={transaction.id} transaction={transaction} onDelete={onDelete} />)}</ul>
      ) : (
        <div className="empty-state"><span aria-hidden="true">⌁</span><h3>No transactions found</h3><p>Add your first transaction or adjust the filters.</p></div>
      )}
    </section>
  )
}
