import { useEffect, useState } from 'react'
import { fetchItems } from '../lib/api'
import type { Item } from '../types'
import { useFilters } from '../context/FilterContext'
import { DateRangePicker } from './DateRangePicker'
import { ItemSelect } from './ItemSelect'

export function DashboardFilters() {
  const {
    filters,
    setPeriod,
    setDateRange,
    setItemId,
    setUserType,
  } = useFilters()
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [filtersExpanded, setFiltersExpanded] = useState(false)

  useEffect(() => {
    fetchItems()
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50">
      <button
        type="button"
        onClick={() => setFiltersExpanded((e) => !e)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-slate-50/80 dark:hover:bg-slate-700/30 sm:rounded-2xl sm:px-6"
        aria-expanded={filtersExpanded}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </span>
          <div>
            <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
              Filters
            </h2>
          </div>
        </div>
        <svg
          className={`h-5 w-5 text-slate-400 transition sm:hidden ${filtersExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`border-t border-slate-100 px-5 pb-5 pt-4 dark:border-slate-700/80 sm:px-6 ${
          filtersExpanded ? 'block' : 'hidden sm:block'
        }`}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Date range
            </label>
            <DateRangePicker
              start={filters.dateFrom}
              end={filters.dateTo}
              onChange={setDateRange}
              placeholder="Select start and end date"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Period
            </label>
            <div className="relative">
              <select
                value={filters.period}
                onChange={(e) => setPeriod(e.target.value as 'daily' | 'weekly' | 'monthly')}
                className="w-full min-h-[46px] appearance-none rounded-xl border border-slate-200 bg-white pl-4 pr-10 py-3 text-sm text-slate-700 shadow-sm transition hover:border-slate-300 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-500"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </span>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Item
            </label>
            <ItemSelect
              items={items}
              value={filters.itemId}
              onChange={setItemId}
              loading={loading}
              placeholder="All items"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              User type
            </label>
            <div className="relative">
              <select
                value={filters.userType}
                onChange={(e) => setUserType(e.target.value as 'foreign' | 'domestic' | '')}
                className="w-full min-h-[46px] appearance-none rounded-xl border border-slate-200 bg-white pl-4 pr-10 py-3 text-sm text-slate-700 shadow-sm transition hover:border-slate-300 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-500"
              >
                <option value="">All</option>
                <option value="foreign">Foreign</option>
                <option value="domestic">Domestic</option>
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
