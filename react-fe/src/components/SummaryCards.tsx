import { useEffect, useState } from 'react'
import { BarChart, Package, Dollar } from '@boxicons/react'
import { fetchSummary } from '../lib/api'
import { useFilters } from '../context/FilterContext'
import { formatNumber, formatCurrency } from '../utils/format'
import type { SummaryData } from '../types'

const CARD_CONFIG = [
  { key: 'total_transactions' as const, label: 'Total Transactions', Icon: BarChart },
  { key: 'total_quantity' as const, label: 'Total Quantity', Icon: Package },
  { key: 'total_value' as const, label: 'Total Value', Icon: Dollar, format: formatCurrency },
]

export function SummaryCards() {
  const { filters } = useFilters()
  const [data, setData] = useState<SummaryData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchSummary(filters)
      .then(setData)
      .catch((e) => setError(e?.message || 'Error loading summary'))
      .finally(() => setLoading(false))
  }, [filters.period, filters.dateFrom, filters.dateTo, filters.itemId, filters.userType])

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-700/80" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50/80 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
        {error}
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CARD_CONFIG.map(({ key, label, Icon, format }) => (
        <div
          key={key}
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/50"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
              <p className="mt-2 text-2xl font-bold tabular-nums text-slate-800 dark:text-slate-100 sm:text-3xl">
                {format ? format(data[key]) : formatNumber(data[key])}
              </p>
            </div>
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400"
              aria-hidden
            >
              <Icon size="md" />
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
