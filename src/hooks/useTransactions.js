import { useCallback, useEffect, useMemo, useState } from 'react'
import { calculateCategoryBreakdown, calculateSummary } from '../utils/calculations'
import { filterTransactions } from '../utils/filterTransactions'
import { validateTransaction } from '../utils/validation'

const STORAGE_KEY = 'pocketplan-transactions'
const EMPTY_FILTERS = { type: 'all', category: 'all', startDate: '', endDate: '' }

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function useTransactions() {
  const [transactions, setTransactions] = useState(loadTransactions)
  const [filters, setFilters] = useState(EMPTY_FILTERS)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  const summary = useMemo(() => calculateSummary(transactions), [transactions])
  const categoryBreakdown = useMemo(() => calculateCategoryBreakdown(transactions), [transactions])
  const filteredTransactions = useMemo(
    () => filterTransactions(transactions, filters).sort((a, b) => b.date.localeCompare(a.date)),
    [transactions, filters],
  )

  const addTransaction = useCallback(
    (values) => {
      const transaction = { ...values, amount: Number(values.amount) }
      const error = validateTransaction(transaction, summary.balance)
      if (error) return { ok: false, error }

      const id = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`
      setTransactions((current) => [...current, { ...transaction, id }])
      return { ok: true }
    },
    [summary.balance],
  )

  const deleteTransaction = useCallback((id) => {
    setTransactions((current) => current.filter((transaction) => transaction.id !== id))
  }, [])

  const updateFilters = useCallback((name, value) => {
    setFilters((current) => ({ ...current, [name]: value }))
  }, [])

  const clearFilters = useCallback(() => setFilters(EMPTY_FILTERS), [])

  return {
    transactions,
    filteredTransactions,
    filters,
    summary,
    categoryBreakdown,
    addTransaction,
    deleteTransaction,
    updateFilters,
    clearFilters,
  }
}
