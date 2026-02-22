const TIMEZONE = 'Asia/Jakarta'

const formatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

function formatToYYYYMMDD(date: Date): string {
  const parts = formatter.formatToParts(date)
  const y = parts.find((p) => p.type === 'year')?.value
  const m = parts.find((p) => p.type === 'month')?.value
  const d = parts.find((p) => p.type === 'day')?.value
  return `${y}-${m}-${d}`
}

export function today(): string {
  return formatToYYYYMMDD(new Date())
}

export function monthsAgo(months: number): string {
  const d = new Date()
  d.setMonth(d.getMonth() - months)
  return formatToYYYYMMDD(d)
}

export function defaultDateRange(): [string, string] {
  return [monthsAgo(3), today()]
}

const displayFormatter = new Intl.DateTimeFormat('id-ID', {
  timeZone: TIMEZONE,
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatDateForDisplay(date: Date): string {
  return displayFormatter.format(date)
}
