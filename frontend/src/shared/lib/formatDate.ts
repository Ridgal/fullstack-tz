/** API returns UTC; SQLite may omit timezone in ISO string — treat as UTC. */
export function parseApiDate(value: string): Date {
  const hasTimezone = /[zZ]$|[+-]\d{2}:\d{2}$/.test(value)
  return new Date(hasTimezone ? value : `${value}Z`)
}

export function formatDateTime(value: string): string {
  return parseApiDate(value).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
