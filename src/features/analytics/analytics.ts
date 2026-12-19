import type { AppState } from '../../types'
import { weeks, weekForDate } from '../../lib/dates'
import { weeklyPoints } from '../rewards/rewards'

export function mean(values: number[]): number | null {
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null
}
export function percentChange(baseline: number | null, final: number | null): number | null {
  if (baseline === null || final === null || baseline === 0) return null
  return ((baseline - final) / baseline) * 100
}
export function summarize(state: AppState) {
  return weeks.map((week) => {
    const logs = state.logs.filter((l) => weekForDate(state.startedAt, l.date) === week)
    return {
      week,
      label: `${week}. hafta`,
      days: logs.length,
      minutes: mean(logs.map((l) => l.minutes)),
      repeats: logs.length ? logs.reduce((sum, l) => sum + l.repeats, 0) : null,
      before: mean(logs.flatMap((l) => (l.anxietyBefore === null ? [] : [l.anxietyBefore]))),
      after: mean(logs.flatMap((l) => (l.anxietyAfter === null ? [] : [l.anxietyAfter]))),
      exercises: state.exercises.filter((e) => e.week === week).length,
      tasks: (state.tasks[week] ? 1 : 0) + (state.reflections[week] ? 1 : 0),
      points: weeklyPoints(state.rewards, week),
    }
  })
}
export function formatNumber(value: number | null, suffix = ''): string {
  return value === null
    ? 'Henüz veri yok'
    : `${new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 }).format(value)}${suffix}`
}
