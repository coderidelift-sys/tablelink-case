import { useState, useRef, useEffect } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { formatDateForDisplay } from '../utils/dateFormat'

type DateRange = [Date | null, Date | null]

interface DateRangePickerProps {
  start: string
  end: string
  onChange: (dateFrom: string, dateTo: string) => void
  placeholder?: string
  className?: string
}

export function DateRangePicker({
  start,
  end,
  onChange,
  placeholder = 'Select date range',
  className = '',
}: DateRangePickerProps) {
  const [range, setRange] = useState<DateRange>([
    start ? new Date(start) : null,
    end ? new Date(end) : null,
  ])
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setRange([
      start ? new Date(start) : null,
      end ? new Date(end) : null,
    ])
  }, [start, end])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleChange = (update: DateRange) => {
    setRange(update)
    const [startDate, endDate] = update
    if (startDate && endDate) {
      onChange(startDate.toISOString().slice(0, 10), endDate.toISOString().slice(0, 10))
      setIsOpen(false)
    }
  }

  const displayText =
    range[0] && range[1]
      ? `${formatDateForDisplay(range[0])} – ${formatDateForDisplay(range[1])}`
      : placeholder

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="flex w-full min-w-[220px] items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-700 shadow-sm transition hover:border-slate-300 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-500"
      >
        <span className={range[0] && range[1] ? '' : 'text-slate-400'}>
          {displayText}
        </span>
        <svg
          className={`h-4 w-4 shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-600 dark:bg-slate-800">
          <DatePicker
            selectsRange
            startDate={range[0]}
            endDate={range[1]}
            onChange={handleChange}
            monthsShown={2}
            inline
            dateFormat="yyyy-MM-dd"
            maxDate={new Date()}
            className="react-datepicker-range"
            calendarClassName="react-datepicker-range-calendar"
          />
        </div>
      )}
    </div>
  )
}
