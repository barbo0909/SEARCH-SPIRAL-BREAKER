import type { AppState, Mode, StoragePreference } from '../types'
import { emptyState, demoState } from '../data/demo'
import { validateLog } from '../features/daily-log/logs'
import { weeklyPoints, totalPoints } from '../features/rewards/rewards'
import { weeks } from './dates'

export const storageKeys = {
  demo: 'ssb:v1:demo',
  personal: 'ssb:v1:personal',
  active: 'ssb:active-mode',
} as const
export function storageFor(preference: StoragePreference): Storage {
  return preference === 'local' ? localStorage : sessionStorage
}
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
const isWeek = (value: unknown) => weeks.includes(value as 1 | 2 | 3 | 4)
const isRating = (value: unknown, max: number) =>
  Number.isInteger(value) && Number(value) >= 0 && Number(value) <= max

/** Reject incompatible or malformed local data instead of mixing modes or trusting arbitrary JSON. */
export function isAppState(value: unknown, mode: Mode): value is AppState {
  if (
    !isObject(value) ||
    value.version !== 1 ||
    value.mode !== mode ||
    typeof value.onboarded !== 'boolean' ||
    typeof value.startedAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value.startedAt) ||
    Number.isNaN(Date.parse(value.startedAt))
  )
    return false
  if (
    !Array.isArray(value.logs) ||
    !Array.isArray(value.exercises) ||
    !Array.isArray(value.rewards) ||
    !isObject(value.tasks) ||
    !isObject(value.reflections)
  )
    return false
  if (
    value.logs.some(
      (l) =>
        !isObject(l) ||
        typeof l.id !== 'string' ||
        typeof l.date !== 'string' ||
        typeof l.alternative !== 'boolean' ||
        validateLog(
          l as unknown as AppState['logs'][number],
          value.startedAt as string,
          '9999-12-31',
        ) !== null,
    )
  )
    return false
  if (
    new Set(value.logs.map((l) => l.date)).size !== value.logs.length ||
    new Set(value.logs.map((l) => l.id)).size !== value.logs.length
  )
    return false
  if (
    value.exercises.some(
      (e) =>
        !isObject(e) ||
        typeof e.id !== 'string' ||
        !isWeek(e.week) ||
        typeof e.date !== 'string' ||
        typeof e.trigger !== 'string' ||
        typeof e.decision !== 'string' ||
        !Array.isArray(e.answers) ||
        e.answers.some((a) => typeof a !== 'string') ||
        (e.anxiety !== null && !isRating(e.anxiety, 10)),
    )
  )
    return false
  if (
    value.rewards.some(
      (r) =>
        !isObject(r) ||
        typeof r.id !== 'string' ||
        !isWeek(r.week) ||
        !['exercise', 'task', 'reflection'].includes(String(r.kind)) ||
        r.points !== 5 ||
        typeof r.sourceId !== 'string' ||
        typeof r.date !== 'string',
    )
  )
    return false
  const rewards = value.rewards as AppState['rewards']
  if (
    new Set(rewards.map((r) => r.id)).size !== rewards.length ||
    new Set(rewards.map((r) => `${r.kind}:${r.sourceId}`)).size !== rewards.length ||
    totalPoints(rewards) > 80
  )
    return false
  if (
    weeks.some(
      (w) =>
        weeklyPoints(rewards, w) > 20 ||
        rewards.filter((r) => r.week === w && r.kind === 'exercise').length > 2 ||
        ['task', 'reflection'].some(
          (kind) => rewards.filter((r) => r.week === w && r.kind === kind).length > 1,
        ),
    )
  )
    return false
  if (
    Object.entries(value.tasks).some(
      ([w, answers]) =>
        !isWeek(Number(w)) || !Array.isArray(answers) || answers.some((a) => typeof a !== 'string'),
    )
  )
    return false
  if (
    Object.entries(value.reflections).some(
      ([w, answers]) =>
        !isWeek(Number(w)) ||
        !Array.isArray(answers) ||
        answers.length !== 4 ||
        answers.some((a) => !isRating(a, 5) || a < 1),
    )
  )
    return false
  return true
}
export function loadState(
  mode: Mode,
  preference: StoragePreference,
  storage = storageFor(preference),
): { state: AppState; error: string | null } {
  const fallback = () => (mode === 'demo' ? demoState() : emptyState(mode))
  try {
    const raw = storage.getItem(storageKeys[mode])
    if (!raw) return { state: fallback(), error: null }
    const parsed: unknown = JSON.parse(raw)
    if (!isAppState(parsed, mode)) throw new Error('invalid')
    return { state: parsed, error: null }
  } catch {
    return {
      state: fallback(),
      error:
        'Yerel veriler okunamadı. Bu oturum bellekte çalışıyor; mevcut kayıtların üzerine yazılmayacak. Ayarlar’dan uygulama verilerini silebilirsin.',
    }
  }
}
export function saveState(
  state: AppState,
  preference: StoragePreference,
  storage = storageFor(preference),
): void {
  storage.setItem(storageKeys[state.mode], JSON.stringify(state))
}
export function deleteAllData(): void {
  for (const storage of [localStorage, sessionStorage]) {
    for (const key of Object.values(storageKeys)) storage.removeItem(key)
  }
}
