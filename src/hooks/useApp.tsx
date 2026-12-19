import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { AppState, Mode, StoragePreference } from '../types'
import { emptyState } from '../data/demo'
import { loadState, saveState, storageKeys, deleteAllData } from '../lib/storage'
import { activeWeek } from '../lib/dates'
import { totalPoints } from '../features/rewards/rewards'

function initialSession(): {
  mode: Mode | null
  preference: StoragePreference
  state: AppState
  error: string | null
} {
  try {
    const mode = sessionStorage.getItem(storageKeys.active)
    if (mode === 'demo' || mode === 'personal') {
      const preference: StoragePreference =
        mode === 'demo' ||
        (!sessionStorage.getItem(storageKeys.personal) &&
          !!localStorage.getItem(storageKeys.personal))
          ? 'local'
          : 'session'
      return { mode, preference, ...loadState(mode, preference) }
    }
  } catch {
    /* A blocked storage API still allows an in-memory session. */
  }
  return {
    mode: null,
    preference: 'session' as StoragePreference,
    state: emptyState('personal'),
    error: null,
  }
}
type AppContextType = {
  state: AppState
  mode: Mode | null
  preference: StoragePreference
  error: string | null
  week: ReturnType<typeof activeWeek>
  notice: string | null
  begin: (mode: Mode) => boolean
  setPreference: (preference: StoragePreference) => void
  update: (transform: (state: AppState) => AppState, message?: string) => void
  exit: () => void
  clearAll: () => boolean
  dismissNotice: () => void
}
const AppContext = createContext<AppContextType | null>(null)
export function AppProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(initialSession)
  const [state, setState] = useState(initial.state)
  const stateRef = useRef(state)
  const [mode, setMode] = useState<Mode | null>(initial.mode)
  const [preference, setPreference] = useState<StoragePreference>(initial.preference)
  const [error, setError] = useState<string | null>(initial.error)
  const [notice, setNotice] = useState<string | null>(null)
  const [today, setToday] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setToday(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    if (!mode || !state.onboarded || error) return
    try {
      saveState(state, preference)
    } catch {
      setError(
        'Tarayıcı verileri kaydedemedi. Bu oturumda devam edebilirsin; sayfadan ayrılırsan son değişiklikler kaybolabilir.',
      )
    }
  }, [state, mode, preference, error])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 7000)
    return () => clearTimeout(timer)
  }, [notice])
  function begin(nextMode: Mode): boolean {
    let pref: StoragePreference = nextMode === 'demo' ? 'local' : 'session'
    try {
      if (
        nextMode === 'personal' &&
        !sessionStorage.getItem(storageKeys.personal) &&
        localStorage.getItem(storageKeys.personal)
      )
        pref = 'local'
      sessionStorage.setItem(storageKeys.active, nextMode)
    } catch {
      /* Continue without persistence. */
    }
    let loaded: ReturnType<typeof loadState>
    try {
      loaded = loadState(nextMode, pref)
    } catch {
      loaded = {
        state: emptyState(nextMode),
        error: 'Tarayıcı depolaması kapalı. Veriler yalnızca bu oturumun belleğinde tutulacak.',
      }
    }
    stateRef.current = loaded.state
    setState(loaded.state)
    setMode(nextMode)
    setPreference(pref)
    setError(loaded.error)
    return loaded.state.onboarded
  }
  function update(transform: (previous: AppState) => AppState, message?: string) {
    const previous = stateRef.current
    const next = transform(previous)
    stateRef.current = next
    setState(next)
    if (message) {
      const gained = totalPoints(next.rewards) - totalPoints(previous.rewards)
      setNotice(
        gained
          ? `${message} Katılımın için +${gained} puan kazandın.`
          : `${message} Kayıt güncellendi; ek puan verilmedi.`,
      )
    }
  }
  function exit() {
    try {
      sessionStorage.removeItem(storageKeys.active)
    } catch {
      /* no persistence */
    }
    setMode(null)
    setNotice(null)
  }
  function clearAll() {
    try {
      deleteAllData()
      setError(null)
      exit()
      const fresh = emptyState('personal')
      stateRef.current = fresh
      setState(fresh)
      return true
    } catch {
      setError(
        'Tarayıcı depolamasına erişilemiyor. Verileri silmek için tarayıcının site verileri ayarını kullanabilirsin.',
      )
      return false
    }
  }
  return (
    <AppContext.Provider
      value={{
        state,
        mode,
        preference,
        error,
        week: activeWeek(
          state.startedAt,
          `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`,
        ),
        notice,
        begin,
        setPreference,
        update,
        exit,
        clearAll,
        dismissNotice: () => setNotice(null),
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('AppProvider gerekli')
  return value
}
