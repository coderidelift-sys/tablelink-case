import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { fetchByItem } from '../lib/api'
import { useFilters } from '../context/FilterContext'
import { formatNumber } from '../utils/format'
import type { ByItemRow } from '../types'

export function BarChartByItem() {
  const { filters } = useFilters()
  const [data, setData] = useState<ByItemRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchByItem(filters)
      .then(setData)
      .catch((e) => setError(e?.message || 'Error loading items'))
      .finally(() => setLoading(false))
  }, [filters.dateFrom, filters.dateTo, filters.itemId, filters.userType])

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
        <p className="text-slate-500">No items in range.</p>
      </div>
    )
  }

  const chartData = data.map((row) => ({
    name: row.item_code,
    fullName: row.item_name,
    count: row.count,
    total_value: row.total_value,
    total_quantity: row.total_quantity,
  }))

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50 sm:p-5">
      <h3 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Top Items (Transaction Value)
      </h3>
      <div className="h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-600" />
            <XAxis
              type="number"
              tickFormatter={(v) => formatNumber(v)}
              tick={{ fontSize: 11 }}
              className="text-slate-600 dark:text-slate-400"
            />
            <YAxis
              type="category"
              dataKey="name"
              width={55}
              tick={{ fontSize: 10 }}
              className="text-slate-600 dark:text-slate-400"
            />
            <Tooltip
              formatter={(value: number) => [formatNumber(value), 'Total Value']}
              labelFormatter={(_, payload) =>
                payload?.[0]?.payload?.fullName ?? ''
              }
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            />
            <Bar
              dataKey="total_value"
              name="Total Value"
              fill="#10b981"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
