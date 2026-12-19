import { describe, expect, it } from 'vitest'
import type { Reward, Week } from '../types'
import { award, totalPoints, weeklyPoints } from '../features/rewards/rewards'
import { emptyState } from '../data/demo'
import { completeExercise, completeReflection, completeTask } from '../features/intervention/logic'

const date = '2026-12-19'
describe('Katılım puanlaması', () => {
  it('bir beceri pratiğine 5 puan verir ve aynı kaydı tekrar puanlamaz', () => {
    const once = award([], 1, 'exercise', 'practice-a', date)
    expect(totalPoints(once)).toBe(5)
    expect(award(once, 1, 'exercise', 'practice-a', date)).toBe(once)
  })
  it('haftada sadece ilk iki beceri pratiğini puanlar', () => {
    let rewards: Reward[] = []
    for (let i = 0; i < 50; i++) rewards = award(rewards, 1, 'exercise', `exercise-${i}`, date)
    expect(weeklyPoints(rewards, 1)).toBe(10)
    expect(award(rewards, 2, 'exercise', 'week-two-practice', date)).toHaveLength(3)
  })
  it.each(['task', 'reflection'] as const)('%s haftada bir kez puanlanır', (kind) => {
    const rewards = award([], 2, kind, 'first', date)
    expect(award(rewards, 2, kind, 'second', date)).toHaveLength(1)
    expect(totalPoints(award(rewards, 3, kind, 'other-week', date))).toBe(10)
  })
  it('dört haftada 80 ve haftada 20 puanın üstüne çıkmaz', () => {
    let rewards: Reward[] = []
    for (const week of [1, 2, 3, 4] as Week[]) {
      for (let i = 0; i < 10; i++)
        rewards = award(rewards, week, 'exercise', `${week}-exercise-${i}`, date)
      for (let i = 0; i < 10; i++) {
        rewards = award(rewards, week, 'task', `${week}-task-${i}`, date)
        rewards = award(rewards, week, 'reflection', `${week}-reflection-${i}`, date)
      }
      expect(weeklyPoints(rewards, week)).toBe(20)
    }
    expect(totalPoints(rewards)).toBe(80)
    expect(rewards).toHaveLength(16)
  })
  it('karar ve kaygıdan bağımsız olarak pratik katılımını puanlar; kota sonrası pratiği de kaydeder', () => {
    let state = emptyState('personal', date)
    for (let i = 0; i < 3; i++)
      state = completeExercise(state, {
        id: `exercise-${i}`,
        week: 1,
        date,
        trigger: 'Belirsizlik',
        anxiety: 10,
        answers: ['Emin değilim'],
        decision: ['Araştıracağım', 'Profesyonel yardım alacağım', 'Henüz karar vermedim'][i],
      })
    expect(state.exercises).toHaveLength(3)
    expect(totalPoints(state.rewards)).toBe(10)
    const duplicate = completeExercise(state, state.exercises[0])
    expect(duplicate).toBe(state)
  })
  it('görev ve öz değerlendirme güncellenirken tekrar puan vermez; düşük yanıtları geçerli sayar', () => {
    let state = completeTask(emptyState('personal', date), 1, ['ilk'], date)
    state = completeTask(state, 1, ['güncel'], date)
    state = completeReflection(state, 1, [1, 1, 1, 1], date)
    state = completeReflection(state, 1, [2, 2, 2, 2], date)
    expect(state.tasks[1]).toEqual(['güncel'])
    expect(state.reflections[1]).toEqual([2, 2, 2, 2])
    expect(totalPoints(state.rewards)).toBe(10)
  })
})
