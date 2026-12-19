import type { Reward, RewardKind, Week } from '../../types'

export function weeklyPoints(rewards: Reward[], week: Week): number {
  return rewards.filter((r) => r.week === week).reduce((sum, r) => sum + r.points, 0)
}
export function totalPoints(rewards: Reward[]): number {
  return rewards.reduce((sum, r) => sum + r.points, 0)
}
/** Only participation earns credit. Decisions and anxiety levels never affect rewards. */
export function award(
  rewards: Reward[],
  week: Week,
  kind: RewardKind,
  sourceId: string,
  date: string,
): Reward[] {
  const inWeek = rewards.filter((r) => r.week === week && r.kind === kind)
  if (rewards.some((r) => r.sourceId === sourceId && r.kind === kind)) return rewards
  if (
    inWeek.length >= (kind === 'exercise' ? 2 : 1) ||
    weeklyPoints(rewards, week) >= 20 ||
    totalPoints(rewards) >= 80
  )
    return rewards
  return [...rewards, { id: `${week}:${kind}:${sourceId}`, week, kind, sourceId, points: 5, date }]
}
export function weekCompletion(rewards: Reward[], week: Week): number {
  return (weeklyPoints(rewards, week) / 20) * 100
}
