import type { AppState, Exercise, Week } from '../../types'
import { award } from '../rewards/rewards'

export function completeExercise(state: AppState, exercise: Exercise): AppState {
  if (state.exercises.some((e) => e.id === exercise.id)) return state
  return {
    ...state,
    exercises: [...state.exercises, exercise],
    rewards: award(state.rewards, exercise.week, 'exercise', exercise.id, exercise.date),
  }
}
export function completeTask(
  state: AppState,
  week: Week,
  answers: string[],
  date: string,
): AppState {
  return {
    ...state,
    tasks: { ...state.tasks, [week]: answers },
    rewards: award(state.rewards, week, 'task', `task-${week}`, date),
  }
}
export function completeReflection(
  state: AppState,
  week: Week,
  answers: number[],
  date: string,
): AppState {
  return {
    ...state,
    reflections: { ...state.reflections, [week]: answers },
    rewards: award(state.rewards, week, 'reflection', `reflection-${week}`, date),
  }
}
