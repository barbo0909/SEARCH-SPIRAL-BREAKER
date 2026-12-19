import { beforeEach, describe, expect, it } from 'vitest'
import { demoState, emptyState } from '../data/demo'
import { deleteAllData, isAppState, loadState, saveState, storageKeys } from '../lib/storage'
import { completeTask } from '../features/intervention/logic'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})
describe('Veri saklama ve mod ayrımı', () => {
  it('demo ve kişisel kayıtları ayrı anahtarlarda tutar; yeniden yüklemede puanları korur', () => {
    const demo = demoState()
    const personal = completeTask(emptyState('personal'), 1, ['benim seçimim'], '2026-12-19')
    saveState(demo, 'local')
    saveState(personal, 'local')
    expect(loadState('personal', 'local').state).toEqual(personal)
    expect(loadState('demo', 'local').state).toEqual(demo)
    expect(storageKeys.demo).not.toBe(storageKeys.personal)
  })
  it('kişisel oturum tercihi LocalStorage içermez', () => {
    saveState(emptyState('personal'), 'session')
    expect(sessionStorage.getItem(storageKeys.personal)).not.toBeNull()
    expect(localStorage.getItem(storageKeys.personal)).toBeNull()
  })
  it('yanlış moda ait veri yüklenmesini reddeder', () => {
    localStorage.setItem(storageKeys.personal, JSON.stringify(demoState()))
    const loaded = loadState('personal', 'local')
    expect(loaded.error).not.toBeNull()
    expect(loaded.state.logs).toEqual([])
    expect(loaded.state.rewards).toEqual([])
  })
  it('bozuk veya uyumsuz veri için geri alınabilir hata bildirir', () => {
    localStorage.setItem(storageKeys.demo, '{broken')
    expect(loadState('demo', 'local').error).not.toBeNull()
    expect(localStorage.getItem(storageKeys.demo)).toBe('{broken')
    expect(isAppState({ ...emptyState('personal'), version: 99 }, 'personal')).toBe(false)
    expect(isAppState({ ...emptyState('personal'), logs: [null] }, 'personal')).toBe(false)
  })
  it('kalıcı puan verilerinin kota veya tekrar kurallarına aykırı olmasını reddeder', () => {
    const state = demoState()
    expect(isAppState(state, 'demo')).toBe(true)
    expect(isAppState({ ...state, rewards: [...state.rewards, state.rewards[0]] }, 'demo')).toBe(
      false,
    )
  })
  it('silme sadece uygulama anahtarlarını iki depodan kaldırır', () => {
    saveState(demoState(), 'local')
    saveState(emptyState('personal'), 'session')
    localStorage.setItem('unrelated', 'keep')
    sessionStorage.setItem(storageKeys.active, 'demo')
    deleteAllData()
    expect(localStorage.getItem(storageKeys.demo)).toBeNull()
    expect(sessionStorage.getItem(storageKeys.personal)).toBeNull()
    expect(sessionStorage.getItem(storageKeys.active)).toBeNull()
    expect(localStorage.getItem('unrelated')).toBe('keep')
  })
  it('depolama erişim hatalarını yakalar', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked')
      },
    } as unknown as Storage
    expect(loadState('personal', 'local', blocked).error).not.toBeNull()
  })
})
