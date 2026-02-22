import { createContext, useContext, useState, type ReactNode } from 'react'
import type { DashboardFiltersState, Period, UserType } from '../types'
import { defaultDateRange } from '../utils/dateFormat'

const [defaultDateFrom, defaultDateTo] = defaultDateRange()

const defaultFilters: DashboardFiltersState = {
  period: 'daily',
  dateFrom: defaultDateFrom,
  dateTo: defaultDateTo,
  itemId: '',
  userType: '',
}

type FilterContextValue = {
  filters: DashboardFiltersState
  setPeriod: (p: Period) => void
  setDateFrom: (d: string) => void
  setDateTo: (d: string) => void
  setDateRange: (from: string, to: string) => void
  setItemId: (id: string) => void
  setUserType: (t: UserType | '') => void
  setFilters: (f: Partial<DashboardFiltersState>) => void
}

const FilterContext = createContext<FilterContextValue | null>(null)

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFiltersState] = useState<DashboardFiltersState>(defaultFilters)

  const setPeriod = (period: Period) => setFiltersState((prev) => ({ ...prev, period }))
  const setDateFrom = (dateFrom: string) => setFiltersState((prev) => ({ ...prev, dateFrom }))
  const setDateTo = (dateTo: string) => setFiltersState((prev) => ({ ...prev, dateTo }))
  const setDateRange = (dateFrom: string, dateTo: string) =>
    setFiltersState((prev) => ({ ...prev, dateFrom, dateTo }))
  const setItemId = (itemId: string) => setFiltersState((prev) => ({ ...prev, itemId }))
  const setUserType = (userType: UserType | '') => setFiltersState((prev) => ({ ...prev, userType }))
  const setFilters = (f: Partial<DashboardFiltersState>) => setFiltersState((prev) => ({ ...prev, ...f }))

  return (
    <FilterContext.Provider
      value={{
        filters,
        setPeriod,
        setDateFrom,
        setDateTo,
        setDateRange,
        setItemId,
        setUserType,
        setFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  )
}

export function useFilters() {
  const ctx = useContext(FilterContext)
  if (!ctx) throw new Error('useFilters must be used within FilterProvider')
  return ctx
}
