export type DisplayLocale = 'ja' | 'en'

const DATE: Record<DisplayLocale, Intl.DateTimeFormat> = {
  ja: new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  }),
  en: new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
}

const NUMBER: Record<DisplayLocale, Intl.NumberFormat> = {
  ja: new Intl.NumberFormat('ja-JP'),
  en: new Intl.NumberFormat('en-GB'),
}

const RANGE_SEPARATOR: Record<DisplayLocale, string> = {
  ja: '〜',
  en: ' to ',
}

export function formatDate(isoDate: string, locale: DisplayLocale = 'en') {
  return DATE[locale].format(new Date(`${isoDate.slice(0, 10)}T00:00:00Z`))
}

export function formatDateRange(
  from: string,
  to: string,
  locale: DisplayLocale = 'en',
) {
  return `${formatDate(from, locale)}${RANGE_SEPARATOR[locale]}${formatDate(to, locale)}`
}

export function formatNumber(value: number, locale: DisplayLocale = 'en') {
  return NUMBER[locale].format(value)
}

export function formatTime(
  hours: number,
  minutes: number,
  locale: DisplayLocale = 'en',
) {
  const mm = String(minutes).padStart(2, '0')
  if (locale === 'ja') return `${String(hours).padStart(2, '0')}:${mm}`
  if (hours === 0 && minutes === 0) return 'midnight'
  if (hours === 12 && minutes === 0) return 'midday'
  const suffix = hours < 12 ? 'am' : 'pm'
  const hour = hours % 12 || 12
  return minutes === 0 ? `${hour}${suffix}` : `${hour}:${mm}${suffix}`
}
