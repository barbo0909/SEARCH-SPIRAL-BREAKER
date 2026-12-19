import { useState } from 'react'
import { ArrowRight, CalendarDays, NotebookPen, Pencil, Plus, Trash2 } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Modal, Note, PageHeading } from '../../components/ui'
import { useApp } from '../../hooks/useApp'
import { addDays, formatDate, localDate, weekForDate } from '../../lib/dates'
import type { DailyLog } from '../../types'
import { upsertLog, validateLog } from './logs'

function AnxietySelect({
  label,
  id,
  value,
  onChange,
}: {
  label: string
  id: string
  value: number | null
  onChange: (v: number | null) => void
}) {
  return (
    <label htmlFor={id} className="form-field">
      {label} <span className="field-hint">İsteğe bağlı · 0: hiç yok, 10: çok yüksek</span>
      <select
        id={id}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
      >
        <option value="">Paylaşmak istemiyorum</option>
        {Array.from({ length: 11 }, (_, i) => (
          <option key={i} value={i}>
            {i}
          </option>
        ))}
      </select>
    </label>
  )
}
export default function DailyLogPage() {
  const { state, mode, update } = useApp()
  const [editing, setEditing] = useState<DailyLog | null>(null)
  const [removing, setRemoving] = useState<DailyLog | null>(null)
  const [error, setError] = useState('')
  const maxDate = [localDate(), addDays(state.startedAt, 27)].sort()[0]
  const logs = [...state.logs].sort((a, b) => b.date.localeCompare(a.date))
  function openNew() {
    setError('')
    setEditing({
      id: crypto.randomUUID(),
      date: maxDate,
      minutes: 0,
      repeats: 0,
      anxietyBefore: null,
      anxietyAfter: null,
      alternative: false,
    })
  }
  function save() {
    if (!editing) return
    const validation = validateLog(editing, state.startedAt)
    if (validation) {
      setError(validation)
      return
    }
    if (state.logs.some((l) => l.date === editing.date && l.id !== editing.id)) {
      setError('Bu tarih için zaten bir kayıt var. İlgili kaydın Düzenle butonunu kullan.')
      return
    }
    update((s) => upsertLog(s, editing))
    setEditing(null)
  }
  return (
    <>
      <PageHeading
        eyebrow="YARGILAMADAN, SADECE GÖZLEMLE"
        title="Günlüğün."
        description="Arama alışkanlıklarını birkaç küçük soruyla görünür kıl."
        action={
          <Button onClick={openNew}>
            <Plus size={18} /> Günlük kayıt ekle
          </Button>
        }
      />
      <Note>
        Bu kayıtlar manuel öz bildirimdir. Tarayıcı geçmişin veya diğer sitelerde geçirdiğin süre
        otomatik izlenmez. Kayıt olmayan günler sıfır olarak hesaplanmaz.
      </Note>
      {mode === 'demo' && (
        <div className="simulation-note">
          <span className="tiny-dot" /> Örnek / Simülasyon verisi · Burada eklediğin kayıtlar da
          demo alanında kalır.
        </div>
      )}
      <Card className="log-card">
        <div className="section-heading">
          <div>
            <span className="eyebrow">KENDİNE KISA BİR BAKIŞ</span>
            <h2>Günlük kayıtların</h2>
          </div>
          <Badge tone="mint">{logs.length} kayıtlı gün</Badge>
        </div>
        {!logs.length ? (
          <EmptyState title="İlk kaydın için buradayız.">
            Hatırladığın kadarıyla başla. Araştırma yapmadığın bir günü de sıfır dakika olarak
            kendin kaydedebilirsin.
          </EmptyState>
        ) : (
          <div className="table-wrap">
            <table className="logs-table">
              <caption className="sr-only">Manuel günlük araştırma kayıtları</caption>
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>Süre</th>
                  <th>Tekrar</th>
                  <th>Kaygı önce / sonra</th>
                  <th>Alternatif davranış</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <strong>
                        <CalendarDays size={15} /> {formatDate(log.date)}
                      </strong>
                      <small>{weekForDate(state.startedAt, log.date)}. hafta</small>
                    </td>
                    <td>{log.minutes} dk</td>
                    <td>{log.repeats}</td>
                    <td>
                      {log.anxietyBefore ?? '—'} <ArrowRight size={12} className="inline-icon" />{' '}
                      {log.anxietyAfter ?? '—'}
                    </td>
                    <td>
                      <Badge tone={log.alternative ? 'mint' : ''}>
                        {log.alternative ? 'Denedim' : 'Denemedim'}
                      </Badge>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          aria-label={`${formatDate(log.date)} kaydını düzenle`}
                          onClick={() => {
                            setError('')
                            setEditing({ ...log })
                          }}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          aria-label={`${formatDate(log.date)} kaydını sil`}
                          onClick={() => setRemoving(log)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <div className="gentle-reminder">
        <NotebookPen size={17} /> Sürelerin artması veya azalması bir başarı ölçütü değildir. Bu
        kayıtlar yalnızca kendi örüntülerini fark etmene destek olur.
      </div>
      {editing && (
        <Modal
          title={
            state.logs.some((l) => l.id === editing.id)
              ? 'Günlük kaydını düzenle'
              : 'Kendinle kısa bir kontrol'
          }
          onClose={() => setEditing(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault()
              save()
            }}
            className="log-form"
          >
            <p className="muted">
              Hastalık, belirti veya arama kelimesi paylaşmadan kaydedebilirsin.
            </p>
            <label className="form-field" htmlFor="log-date">
              Tarih
              <input
                required
                id="log-date"
                type="date"
                min={state.startedAt}
                max={maxDate}
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              />
            </label>
            <div className="form-grid">
              <label className="form-field" htmlFor="log-minutes">
                Toplam araştırma süresi<span className="field-hint">Dakika · 0–1440</span>
                <input
                  required
                  id="log-minutes"
                  type="number"
                  inputMode="numeric"
                  min="0"
                  max="1440"
                  step="1"
                  value={Number.isNaN(editing.minutes) ? '' : editing.minutes}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      minutes: e.target.value === '' ? NaN : Number(e.target.value),
                    })
                  }
                />
              </label>
              <label className="form-field" htmlFor="log-repeats">
                Aynı konuda tekrar arama<span className="field-hint">Arama sayısı · 0–1000</span>
                <input
                  required
                  id="log-repeats"
                  type="number"
                  inputMode="numeric"
                  min="0"
                  max="1000"
                  step="1"
                  value={Number.isNaN(editing.repeats) ? '' : editing.repeats}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      repeats: e.target.value === '' ? NaN : Number(e.target.value),
                    })
                  }
                />
              </label>
            </div>
            <div className="form-grid">
              <AnxietySelect
                label="Arama öncesi kaygı"
                id="before-anxiety"
                value={editing.anxietyBefore}
                onChange={(v) => setEditing({ ...editing, anxietyBefore: v })}
              />
              <AnxietySelect
                label="Arama sonrası kaygı"
                id="after-anxiety"
                value={editing.anxietyAfter}
                onChange={(v) => setEditing({ ...editing, anxietyAfter: v })}
              />
            </div>
            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={editing.alternative}
                onChange={(e) => setEditing({ ...editing, alternative: e.target.checked })}
              />
              <span>
                Alternatif bir baş etme davranışı denedim.
                <small>Denememiş olman da geçerli bir gözlem.</small>
              </span>
            </label>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
            <div className="modal-actions">
              <Button type="button" variant="ghost" onClick={() => setEditing(null)}>
                Vazgeç
              </Button>
              <Button type="submit">
                Kaydı kaydet <ArrowRight size={16} />
              </Button>
            </div>
          </form>
        </Modal>
      )}
      {removing && (
        <Modal title="Bu kaydı silmek istiyor musun?" onClose={() => setRemoving(null)}>
          <p>
            {formatDate(removing.date)} tarihli öz bildirim kaydın silinecek. Bu işlem katılım
            puanlarını etkilemez.
          </p>
          <div className="modal-actions">
            <Button variant="ghost" onClick={() => setRemoving(null)}>
              Vazgeç
            </Button>
            <Button
              onClick={() => {
                update((s) => ({ ...s, logs: s.logs.filter((l) => l.id !== removing.id) }))
                setRemoving(null)
              }}
            >
              <Trash2 size={16} /> Kaydı sil
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}
