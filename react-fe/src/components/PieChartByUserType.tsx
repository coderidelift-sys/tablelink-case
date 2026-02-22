import { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { fetchByUserType } from '../lib/api'
import { useFilters } from '../context/FilterContext'
import { formatNumber } from '../utils/format'
import type { ByUserTypeRow } from '../types'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']

export function PieChartByUserType() {
  const { filters } = useFilters()
  const [data, setData] = useState<ByUserTypeRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchByUserType(filters)
      .then(setData)
      .catch((e) => setError(e?.message || 'Error loading user type distribution'))
      .finally(() => setLoading(false))
  }, [filters.dateFrom, filters.dateTo, filters.itemId])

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
        <p className="text-slate-500">No distribution data.</p>
      </div>
    )
  }

  const chartData = data.map((row, i) => ({
    name: row.user_type === 'foreign' ? 'Foreign' : 'Domestic',
    value: row.count,
    total_value: row.total_value,
    color: COLORS[i % COLORS.length],
  }))

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50 sm:p-5">
      <h3 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Transaction Distribution by User Type (Buyer)
      </h3>
      <div className="h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(1)}%`
              }
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, _name, props) => [
                formatNumber(value),
                `${props.payload?.name} (transactions)`,
              ]}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
