import { FilterProvider } from './context/FilterContext'
import { DashboardFilters } from './components/DashboardFilters'
import { SummaryCards } from './components/SummaryCards'
import { LineChartTrend } from './components/LineChartTrend'
import { BarChartByItem } from './components/BarChartByItem'
import { PieChartByUserType } from './components/PieChartByUserType'
import { TransactionsTable } from './components/TransactionsTable'

function App() {
  return (
    <FilterProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/80">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100 sm:text-2xl">
                  Dashboard
                </h1>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="space-y-6 lg:space-y-8">
            <DashboardFilters />
            <SummaryCards />

            <section className="grid gap-6 lg:grid-cols-2">
              <LineChartTrend />
              <PieChartByUserType />
            </section>

            <BarChartByItem />

            <section>
              <TransactionsTable />
            </section>
          </div>
        </main>
      </div>
    </FilterProvider>
  )
}

export default App
