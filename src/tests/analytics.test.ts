import { describe, expect, it } from 'vitest'
import { mean, percentChange, summarize } from '../features/analytics/analytics'
import { emptyState } from '../data/demo'
import { activeWeek, addDays, daysBetween, weekForDate } from '../lib/dates'

describe('Öz bildirim analizi', () => {
  it.each([
    [40, 20, 50],
    [20, 40, -100],
    [20, 20, 0],
    [40, 0, 100],
  ])('yüzdelik değişimi hesaplar: %s → %s', (first, last, expected) =>
    expect(percentChange(first, last)).toBe(expected),
  )
  it('başlangıç sıfırsa veya herhangi bir ölçüm eksikse değişim hesaplamaz', () => {
    expect(percentChange(0, 10)).toBeNull()
    expect(percentChange(null, 10)).toBeNull()
    expect(percentChange(10, null)).toBeNull()
  })
  it('boş diziyi sıfır olarak hesaplamaz', () => {
    expect(mean([])).toBeNull()
    expect(mean([0])).toBe(0)
  })
  it('eksik günleri ve boş kaygı yanıtlarını ortalamadan çıkarır', () => {
    const state = emptyState('personal', '2026-12-01')
    state.logs = [
      {
        id: '1',
        date: '2026-12-01',
        minutes: 20,
        repeats: 2,
        anxietyBefore: null,
        anxietyAfter: 5,
        alternative: false,
      },
      {
        id: '2',
        date: '2026-12-03',
        minutes: 40,
        repeats: 3,
        anxietyBefore: 10,
        anxietyAfter: null,
        alternative: true,
      },
    ]
    const data = summarize(state)
    expect(data[0]).toMatchObject({ days: 2, minutes: 30, repeats: 5, before: 10, after: 5 })
    expect(data[1]).toMatchObject({
      days: 0,
      minutes: null,
      repeats: null,
      before: null,
      after: null,
    })
  })
})
describe('Takvim ve hafta sınırları', () => {
  it('yedi gün arayla ilerler ve 1–4 arasında kalır', () => {
    expect(activeWeek('2026-12-01', '2026-12-07')).toBe(1)
    expect(activeWeek('2026-12-01', '2026-12-08')).toBe(2)
    expect(activeWeek('2026-12-01', '2027-01-20')).toBe(4)
    expect(weekForDate('2026-12-01', '2026-11-30')).toBeNull()
    expect(weekForDate('2026-12-01', '2026-12-28')).toBe(4)
    expect(weekForDate('2026-12-01', '2026-12-29')).toBeNull()
  })
  it('takvim günü farkını yaz saati ve yıl sınırından bağımsız hesaplar', () => {
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2)
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })
})
