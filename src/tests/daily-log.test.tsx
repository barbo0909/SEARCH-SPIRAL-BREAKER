import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from '../hooks/useApp'
import { emptyState } from '../data/demo'
import { localDate } from '../lib/dates'
import { saveState, storageKeys } from '../lib/storage'
import DailyLogPage from '../features/daily-log/DailyLogPage'
import { validateLog } from '../features/daily-log/logs'

describe('Günlük öz bildirim', () => {
  it('gelecek tarih, kesirli süre, taşan değer ve geçersiz tarih kabul etmez', () => {
    const today = '2026-12-19'
    const base = {
      id: 'a',
      date: today,
      minutes: 20,
      repeats: 1,
      anxietyBefore: null,
      anxietyAfter: null,
      alternative: false,
    }
    expect(validateLog(base, today, today)).toBeNull()
    for (const invalid of [
      { minutes: -1 },
      { minutes: 1441 },
      { minutes: 0.5 },
      { date: '2026-12-20' },
      { date: '2026-02-30' },
      { repeats: -1 },
      { anxietyBefore: 11 },
    ])
      expect(validateLog({ ...base, ...invalid }, today, today)).not.toBeNull()
  })
  it('klavyeyle kayıt ekler, düzenler ve siler; kayıtlar yenileme için saklanır', async () => {
    const user = userEvent.setup()
    saveState({ ...emptyState('personal'), onboarded: true }, 'local')
    sessionStorage.setItem(storageKeys.active, 'personal')
    render(
      <MemoryRouter>
        <AppProvider>
          <DailyLogPage />
        </AppProvider>
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('button', { name: /Günlük kayıt ekle/i }))
    const dialog = screen.getByRole('dialog')
    const duration = within(dialog).getByLabelText(/Toplam araştırma süresi/i)
    await user.clear(duration)
    await user.type(duration, '25')
    await user.click(within(dialog).getByRole('button', { name: 'Kaydı kaydet' }))
    expect(screen.getByText('25 dk')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(storageKeys.personal)!).logs[0].date).toBe(localDate())
    await user.click(screen.getByRole('button', { name: /kaydını düzenle/ }))
    const editable = screen.getByLabelText(/Toplam araştırma süresi/i)
    await user.clear(editable)
    await user.type(editable, '30')
    await user.click(screen.getByRole('button', { name: 'Kaydı kaydet' }))
    expect(screen.getByText('30 dk')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /kaydını sil/ }))
    await user.click(screen.getByRole('button', { name: 'Kaydı sil' }))
    expect(screen.queryByText('30 dk')).not.toBeInTheDocument()
    expect(screen.getByText('İlk kaydın için buradayız.')).toBeInTheDocument()
  })
})
