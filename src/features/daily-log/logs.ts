import type { AppState, DailyLog } from '../../types'
import { localDate, weekForDate } from '../../lib/dates'

export function validateLog(log: DailyLog, startedAt: string, today = localDate()): string | null {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(log.date) ||
    localDate(new Date(`${log.date}T12:00:00`)) !== log.date
  )
    return 'Geçerli bir tarih seç.'
  if (!weekForDate(startedAt, log.date) || log.date > today)
    return 'Program başlangıcı ile bugün arasında, 28 günlük program içinde bir tarih seç.'
  if (!Number.isInteger(log.minutes) || log.minutes < 0 || log.minutes > 1440)
    return 'Süre 0–1440 arasında tam bir dakika olmalı.'
  if (!Number.isInteger(log.repeats) || log.repeats < 0 || log.repeats > 1000)
    return 'Tekrarlayan arama sayısı 0–1000 arasında tam sayı olmalı.'
  for (const value of [log.anxietyBefore, log.anxietyAfter]) {
    if (value !== null && (!Number.isInteger(value) || value < 0 || value > 10))
      return 'Kaygı düzeyi 0–10 arasında olmalı veya boş bırakılmalı.'
  }
  return null
}
export function upsertLog(state: AppState, log: DailyLog): AppState {
  return {
    ...state,
    logs: [...state.logs.filter((l) => l.id !== log.id && l.date !== log.date), log].sort((a, b) =>
      b.date.localeCompare(a.date),
    ),
  }
}
