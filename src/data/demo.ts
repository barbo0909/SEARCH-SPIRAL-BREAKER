import type { AppState, Mode, Week } from '../types'
import { addDays, localDate, weeks } from '../lib/dates'
import { award } from '../features/rewards/rewards'

export function emptyState(mode: Mode, today = localDate()): AppState {
  return {
    version: 1,
    mode,
    startedAt: today,
    onboarded: false,
    logs: [],
    exercises: [],
    rewards: [],
    tasks: {},
    reflections: {},
  }
}
export function demoState(today = localDate()): AppState {
  const state = emptyState('demo', addDays(today, -24))
  const durations = [
    [42, 36, 48, 38, 41],
    [33, 28, 37, 30, 32],
    [24, 28, 20, 26, 22],
    [18, 24, 16, 20],
  ]
  weeks.forEach((week) => {
    durations[week - 1].forEach((minutes, i) => {
      const date = addDays(state.startedAt, (week - 1) * 7 + i)
      state.logs.push({
        id: `demo-log-${date}`,
        date,
        minutes,
        repeats: Math.max(1, 7 - week - (i % 2)),
        anxietyBefore: 9 - week,
        anxietyAfter: 8 - week,
        alternative: week > 1 || i % 2 === 0,
      })
    })
    const count = week < 4 ? 2 : 1
    for (let i = 0; i < count; i++) {
      const id = `demo-exercise-${week}-${i}`
      const date = addDays(state.startedAt, (week - 1) * 7 + i)
      state.exercises.push({
        id,
        week: week as Week,
        date,
        trigger: 'Kurgu senaryoyla pratik yapıyorum.',
        anxiety: null,
        answers: ['Emin değilim', 'Evet', 'Hayır', 'Kesinlik hissi'],
        decision: 'Dikkatimi başka bir aktiviteye yönlendireceğim.',
      })
      state.rewards = award(state.rewards, week, 'exercise', id, date)
    }
    if (week < 4) {
      state.tasks[week] = ['Simülasyonda tamamlandı']
      state.reflections[week] = [3, 3, 4, 3]
      state.rewards = award(
        state.rewards,
        week,
        'task',
        `task-${week}`,
        addDays(state.startedAt, week * 7 - 1),
      )
      state.rewards = award(
        state.rewards,
        week,
        'reflection',
        `reflection-${week}`,
        addDays(state.startedAt, week * 7 - 1),
      )
    }
  })
  return state
}
