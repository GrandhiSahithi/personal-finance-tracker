import { useState } from 'react'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants/categories'

const today = new Date().toISOString().slice(0, 10)
const initialForm = { type: 'income', amount: '', category: 'Salary', date: today }

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState({ type: '', text: '' })
  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: value,
      ...(name === 'type' && {
        category: value === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0],
      }),
    }))
    setMessage({ type: '', text: '' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = onAdd(form)
    if (!result.ok) return setMessage({ type: 'error', text: result.error })
    setForm((current) => ({ ...current, amount: '' }))
    setMessage({ type: 'success', text: 'Transaction added successfully.' })
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div><span className="eyebrow">New entry</span><h2>Add transaction</h2></div>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <fieldset className="type-toggle">
          <legend>Transaction type</legend>
          {['income', 'expense'].map((type) => (
            <label className={form.type === type ? 'selected' : ''} key={type}>
              <input type="radio" name="type" value={type} checked={form.type === type} onChange={handleChange} />
              {type[0].toUpperCase() + type.slice(1)}
            </label>
          ))}
        </fieldset>
        <label>Amount ($)<input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" value={form.amount} onChange={handleChange} required /></label>
        <div className="form-row">
          <label>Category<select name="category" value={form.category} onChange={handleChange}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label>Date<input name="date" type="date" max={today} value={form.date} onChange={handleChange} required /></label>
        </div>
        {message.text && <p className={`form-message ${message.type}`} role="alert">{message.text}</p>}
        <button className="primary-button" type="submit">Add transaction <span aria-hidden="true">→</span></button>
      </form>
    </section>
  )
}
