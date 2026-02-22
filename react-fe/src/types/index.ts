export type Period = 'daily' | 'weekly' | 'monthly'
export type UserType = 'foreign' | 'domestic'

export interface DashboardFiltersState {
  period: Period
  dateFrom: string
  dateTo: string
  itemId: string
  userType: UserType | ''
}

export interface SummaryData {
  total_transactions: number
  total_quantity: number
  total_value: number
}

export interface TrendPoint {
  period: string
  label: string
  count: number
  total_quantity: number
  total_value: number
}

export interface ByItemRow {
  item_id: string
  item_code: string
  item_name: string
  count: number
  total_quantity: number
  total_value: number
}

export interface ByUserTypeRow {
  user_type: string
  count: number
  total_quantity: number
  total_value: number
}

export interface Item {
  id: string
  item_code: string
  item_name: string
  minimum_price: number
  maximum_price: number
}

export interface Transaction {
  id: string
  buyer_id: string
  seller_id: string
  item_id: string
  quantity: number
  price: number
  total_value: number
  created_at: string
  updated_at: string
  buyer?: { id: string; name: string; type: string }
  seller?: { id: string; name: string; type: string }
  item?: { id: string; item_code: string; item_name: string }
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
    from: number
    to: number
  }
  links: {
    first: string
    last: string
    prev: string | null
    next: string | null
  }
}
