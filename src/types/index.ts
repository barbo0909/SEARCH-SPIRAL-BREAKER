export type Mode = 'demo' | 'personal'
export type StoragePreference = 'session' | 'local'
export type Week = 1 | 2 | 3 | 4
export type RewardKind = 'exercise' | 'task' | 'reflection'
export interface DailyLog {
  id: string
  date: string
  minutes: number
  repeats: number
  anxietyBefore: number | null
  anxietyAfter: number | null
  alternative: boolean
}
export interface Exercise {
  id: string
  week: Week
  date: string
  trigger: string
  anxiety: number | null
  answers: string[]
  decision: string
}
export interface Reward {
  id: string
  week: Week
  kind: RewardKind
  sourceId: string
  points: 5
  date: string
}
export interface AppState {
  version: 1
  mode: Mode
  startedAt: string
  onboarded: boolean
  logs: DailyLog[]
  exercises: Exercise[]
  rewards: Reward[]
  tasks: Partial<Record<Week, string[]>>
  reflections: Partial<Record<Week, number[]>>
}
export interface WeekContent {
  week: Week
  title: string
  short: string
  aim: string
  goal: string
  topics: { title: string; body: string }[]
  workshop: { minutes: number; title: string }[]
  taskTitle: string
  scenario: string
  questions: { label: string; options: string[]; explanation?: string }[]
}
