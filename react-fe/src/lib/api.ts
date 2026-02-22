import axios from 'axios'
import type {
  SummaryData,
  TrendPoint,
  ByItemRow,
  ByUserTypeRow,
  Item,
  Transaction,
  PaginatedResponse,
  DashboardFiltersState,
} from '../types'

const baseURL =
  import.meta.env.VITE_API_URL ||
  (typeof window !== 'undefined' ? '' : 'http://localhost:8000')

export const api = axios.create({
  baseURL: baseURL ? `${baseURL.replace(/\/$/, '')}/api` : '/api',
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
})

function toParams(filters: DashboardFiltersState): Record<string, string> {
  const params: Record<string, string> = {}
  if (filters.period) params.period = filters.period
  if (filters.dateFrom) params.date_from = filters.dateFrom
  if (filters.dateTo) params.date_to = filters.dateTo
  if (filters.itemId) params.item_id = filters.itemId
  if (filters.userType) params.user_type = filters.userType
  return params
}

export async function fetchSummary(filters: DashboardFiltersState): Promise<SummaryData> {
  const { data } = await api.get<{ data: SummaryData }>('/dashboard/summary', {
    params: toParams(filters),
  })
  return data.data
}

export async function fetchTrend(filters: DashboardFiltersState): Promise<TrendPoint[]> {
  const { data } = await api.get<{ data: TrendPoint[] }>('/dashboard/trend', {
    params: toParams(filters),
  })
  return data.data ?? []
}

export async function fetchByItem(filters: DashboardFiltersState): Promise<ByItemRow[]> {
  const { data } = await api.get<{ data: ByItemRow[] }>('/dashboard/by-item', {
    params: toParams(filters),
  })
  return data.data ?? []
}

export async function fetchByUserType(filters: DashboardFiltersState): Promise<ByUserTypeRow[]> {
  const res = await api.get<{ data: ByUserTypeRow[] }>('/dashboard/by-user-type', {
    params: toParams(filters),
  })
  return res.data.data ?? []
}

export async function fetchItems(): Promise<Item[]> {
  const { data } = await api.get<{ data: Item[] }>('/items')
  return Array.isArray(data.data) ? data.data : (data as unknown as Item[])
}

export async function fetchTransactions(
  filters: DashboardFiltersState,
  page: number,
  perPage: number,
  sortBy: string,
  sortOrder: 'asc' | 'desc',
  search: string
): Promise<PaginatedResponse<Transaction>> {
  const params: Record<string, string | number> = {
    ...toParams(filters),
    page,
    per_page: perPage,
    sort_by: sortBy,
    sort_order: sortOrder,
  }
  if (search.trim()) params.search = search.trim()
  const { data } = await api.get<PaginatedResponse<Transaction>>('/transactions', { params })
  return data
}
