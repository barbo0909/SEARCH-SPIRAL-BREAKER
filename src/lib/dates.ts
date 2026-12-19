import type { Week } from '../types'

export function localDate(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00`)
  d.setDate(d.getDate() + days)
  return localDate(d)
}
export function daysBetween(start: string, end: string): number {
  return Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86400000)
}
export function activeWeek(start: string, today = localDate()): Week {
  return Math.max(1, Math.min(4, Math.floor(daysBetween(start, today) / 7) + 1)) as Week
}
export function weekForDate(start: string, date: string): Week | null {
  const day = daysBetween(start, date)
  return day >= 0 && day < 28 ? ((Math.floor(day / 7) + 1) as Week) : null
}
export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long' }).format(
    new Date(`${date}T12:00:00`),
  )
}
export const weeks: Week[] = [1, 2, 3, 4]
