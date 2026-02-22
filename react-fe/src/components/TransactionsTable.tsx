import { useEffect, useState } from 'react'
import { fetchTransactions } from '../lib/api'
import { useFilters } from '../context/FilterContext'
import { formatNumber, formatCurrency, formatDate } from '../utils/format'
import type { Transaction } from '../types'

type SortBy = 'created_at' | 'quantity' | 'price' | 'buyer_id' | 'seller_id' | 'item_id'
type SortOrder = 'asc' | 'desc'

export function TransactionsTable() {
  const { filters } = useFilters()
  const [data, setData] = useState<Transaction[]>([])
  const [meta, setMeta] = useState<{
    current_page: number
    last_page: number
    per_page: number
    total: number
    from: number
    to: number
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(15)
  const [sortBy, setSortBy] = useState<SortBy>('created_at')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchTransactions(filters, page, perPage, sortBy, sortOrder, search)
      .then((res) => {
        setData(res.data)
        setMeta(res.meta)
      })
      .catch((e) => setError(e?.message || 'Error loading transactions'))
      .finally(() => setLoading(false))
  }, [filters, page, perPage, sortBy, sortOrder, search])

  const handleSort = (col: SortBy) => {
    if (sortBy === col) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(col)
      setSortOrder('desc')
    }
    setPage(1)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearch(searchInput)
    setPage(1)
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-800/50 overflow-hidden">
      <div className="border-b border-slate-100 bg-slate-50/50 px-4 py-4 dark:border-slate-700/80 dark:bg-slate-800/30 sm:px-5">
        <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
          Transactions Table
        </h3>
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search buyer, seller, or item..."
            className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          />
          <button
            type="submit"
            className="min-h-[44px] shrink-0 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:ring-offset-slate-900"
          >
            Search
          </button>
        </form>
      </div>

      {loading && (
        <div className="flex h-40 items-center justify-center p-4">
          <p className="text-slate-500">Loading...</p>
        </div>
      )}

      {error && (
        <div className="p-4 text-red-600 dark:text-red-400">{error}</div>
      )}

      {!loading && !error && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-700/50">
                  <th className="cursor-pointer p-3 font-medium text-slate-700 dark:text-slate-200" onClick={() => handleSort('created_at')}>
                    Date {sortBy === 'created_at' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="p-3 font-medium text-slate-700 dark:text-slate-200">Buyer</th>
                  <th className="p-3 font-medium text-slate-700 dark:text-slate-200">Seller</th>
                  <th className="p-3 font-medium text-slate-700 dark:text-slate-200">Item</th>
                  <th className="cursor-pointer p-3 font-medium text-slate-700 dark:text-slate-200" onClick={() => handleSort('quantity')}>
                    Qty {sortBy === 'quantity' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="cursor-pointer p-3 font-medium text-slate-700 dark:text-slate-200" onClick={() => handleSort('price')}>
                    Price {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="p-3 font-medium text-slate-700 dark:text-slate-200">Total</th>
                </tr>
              </thead>
              <tbody>
                {data.map((t) => (
                  <tr
                    key={t.id}
                    className="border-b border-slate-100 dark:border-slate-700"
                  >
                    <td className="whitespace-nowrap p-3 text-slate-600 dark:text-slate-300">
                      {t.created_at ? formatDate(t.created_at) : '-'}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {t.buyer?.name ?? '-'}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {t.seller?.name ?? '-'}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {t.item ? `${t.item.item_code} – ${t.item.item_name}` : '-'}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {formatNumber(t.quantity)}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {formatCurrency(t.price)}
                    </td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">
                      {formatCurrency(t.total_value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {meta && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 p-3 dark:border-slate-700">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showing {meta.from}–{meta.to} of {formatNumber(meta.total)} transactions
              </p>
              <div className="flex items-center gap-2">
                <select
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value))
                    setPage(1)
                  }}
                  className="rounded border border-slate-300 px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                >
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <div className="flex gap-1">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="min-h-[38px] rounded-lg border border-slate-200 px-3 py-1.5 text-sm transition disabled:opacity-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  >
                    Previous
                  </button>
                  <span className="flex items-center px-2 text-sm text-slate-600 dark:text-slate-300">
                    {page} / {meta.last_page}
                  </span>
                  <button
                    type="button"
                    disabled={page >= meta.last_page}
                    onClick={() => setPage((p) => p + 1)}
                    className="min-h-[38px] rounded-lg border border-slate-200 px-3 py-1.5 text-sm transition disabled:opacity-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
