import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { fetchTrend } from '../lib/api'
import { useFilters } from '../context/FilterContext'
import { formatNumber } from '../utils/format'
import type { TrendPoint } from '../types'

export function LineChartTrend() {
  const { filters } = useFilters()
  const [data, setData] = useState<TrendPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchTrend(filters)
      .then(setData)
      .catch((e) => setError(e?.message || 'Could not load trend'))
      .finally(() => setLoading(false))
  }, [filters.period, filters.dateFrom, filters.dateTo, filters.itemId, filters.userType])

  if (loading) {
    return (
      <div className="flex h-72 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50/80 dark:border-slate-700/80 dark:bg-slate-800/30 sm:h-80">
        <p className="text-slate-500">Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
        {error}
      </div>
    )
  }

  if (!data.length) {
    return (
      <div className="flex h-72 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50/80 dark:border-slate-700/80 dark:bg-slate-800/30 sm:h-80">
        <p className="text-slate-500">No trend data in selected range.</p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50 sm:p-5">
      <h3 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Transaction Trend (Time-series)
      </h3>
      <div className="h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11 }}
              className="text-slate-600 dark:text-slate-400"
            />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => formatNumber(v)}
              className="text-slate-600 dark:text-slate-400"
            />
            <Tooltip
              formatter={(value: number) => [formatNumber(value), 'Count']}
              labelFormatter={(label) => `Period: ${label}`}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            />
            <Line
              type="monotone"
              dataKey="count"
              name="Transactions"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
