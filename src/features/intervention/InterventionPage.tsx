import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  Feather,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { ActionLink, Badge, Button, Card, Note, PageHeading } from '../../components/ui'
import { useApp } from '../../hooks/useApp'
import { completeExercise } from './logic'
import { localDate } from '../../lib/dates'
import type { Week } from '../../types'

export const triggers = [
  'Bedensel bir duyum fark ettim.',
  'İnternette sağlıkla ilgili bir içerik gördüm.',
  'Daha önce araştırdığım bir konuyu tekrar kontrol etmek istiyorum.',
  'Belirsizlik beni rahatsız ediyor.',
  'Rahatlamak ve güvence almak istiyorum.',
  'Kurgu senaryoyla pratik yapıyorum.',
]
const reflections = [
  {
    question: 'Bu araştırma yeni bir bilgi ihtiyacından mı kaynaklanıyor?',
    options: ['Evet', 'Hayır', 'Emin değilim'],
  },
  {
    question: 'Aynı konuyu daha önce araştırdım mı?',
    options: ['Evet', 'Hayır', 'Hatırlamıyorum'],
  },
  {
    question: 'Önceki araştırmalar bana kalıcı bir cevap sağladı mı?',
    options: ['Evet', 'Hayır', 'Emin değilim'],
  },
  {
    question: 'Şu anda güvenilir bilgiye mi, kesinlik hissine mi ulaşmaya çalışıyorum?',
    options: ['Güvenilir bilgi', 'Kesinlik hissi', 'Her ikisi', 'Emin değilim'],
  },
]
const decisions = [
  {
    text: 'Şimdilik tekrarlayıcı araştırmayı bırakacağım.',
    feedback:
      'Tekrarlayan kontrolü fark edip bir ara vermeyi seçtin. Bu seçimini ihtiyaçlarına göre yeniden değerlendirebilirsin.',
  },
  {
    text: 'İhtiyacım olan bilgiyi güvenilir bir kaynaktan alacağım.',
    feedback:
      'Bilgi ihtiyacına alan açtın. Kaynağın yazarını, güncelliğini ve dayanaklarını değerlendirebilirsin.',
  },
  {
    text: 'Dikkatimi başka bir aktiviteye yönlendireceğim.',
    feedback:
      'Kendine başka bir seçenek sundun. Kısa bir yürüyüş veya gündelik bir işe dönmek gibi sana uygun bir aktivite seçebilirsin.',
  },
  {
    text: 'Gerekliyse bir sağlık profesyoneline danışacağım.',
    feedback:
      'Destek istemek geçerli bir seçim. İhtiyacın olan tıbbi yardımı almak için bu uygulamada beklemen gerekmiyor.',
  },
  {
    text: 'Henüz karar vermedim.',
    feedback:
      'Hemen karar vermek zorunda değilsin. Durup ihtiyacını fark etmiş olman da bu pratiğin bir parçası.',
  },
]
export default function InterventionPage() {
  const { state, week, mode, update } = useApp()
  const [step, setStep] = useState(0)
  const [trigger, setTrigger] = useState('')
  const [anxiety, setAnxiety] = useState<number | null>(null)
  const [seconds, setSeconds] = useState(60)
  const [running, setRunning] = useState(false)
  const [answers, setAnswers] = useState<string[]>(['', '', '', ''])
  const [decision, setDecision] = useState('')
  const [finished, setFinished] = useState(false)
  const [credited, setCredited] = useState(false)
  const [practiceWeek, setPracticeWeek] = useState<Week>(week)
  const submitted = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const navigate = useNavigate()
  useEffect(() => {
    heading.current?.focus()
  }, [step, finished])
  useEffect(() => {
    if (!running || seconds <= 0 || step !== 1) return
    const timer = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(timer)
  }, [running, seconds, step])
  useEffect(() => {
    if (seconds === 0) setRunning(false)
  }, [seconds])
  function finish() {
    if (submitted.current || !decision) return
    submitted.current = true
    const exercise = {
      id: crypto.randomUUID(),
      week: practiceWeek,
      date: localDate(),
      trigger,
      anxiety,
      answers,
      decision,
    }
    setCredited(
      state.rewards.filter((r) => r.week === practiceWeek && r.kind === 'exercise').length < 2,
    )
    update((s) => completeExercise(s, exercise), 'Bir beceri egzersizini tamamladın.')
    setFinished(true)
  }
  const stepTitles = ['Fark Et', 'Durakla', 'Değerlendir', 'Karar Ver']
  return (
    <>
      <PageHeading
        eyebrow="KENDİNE BİR NEFESLİK ALAN"
        title="Birlikte, adım adım."
        description="İhtiyacını fark etmek için küçük bir pratik. İstediğin an çıkabilirsin."
      />
      <div className="intervention-layout">
        <aside className="exercise-sidebar">
          {mode === 'demo' && !finished && (
            <label className="demo-week-select">
              Simülasyonda pratik haftası
              <select
                value={practiceWeek}
                disabled={step > 0}
                onChange={(e) => setPracticeWeek(Number(e.target.value) as Week)}
              >
                {[1, 2, 3, 4].map((w) => (
                  <option key={w} value={w}>
                    {w}. hafta
                  </option>
                ))}
              </select>
            </label>
          )}
          <span className="eyebrow">DÖRT KÜÇÜK ADIM</span>
          {stepTitles.map((title, i) => (
            <div
              key={title}
              className={`exercise-step ${step === i && !finished ? 'current' : ''} ${step > i || finished ? 'complete' : ''}`}
            >
              <span>{step > i || finished ? <Check size={17} /> : `0${i + 1}`}</span>
              <div>
                <strong>{title}</strong>
                <small>
                  {
                    [
                      'Tetikleyicini tanı',
                      'Kısa bir alan aç',
                      'İhtiyacına bak',
                      'Sonraki adımını seç',
                    ][i]
                  }
                </small>
              </div>
            </div>
          ))}
          <Note>
            Tıbbi yardım almak istiyorsan hiçbir adımı veya zamanlayıcıyı beklemen gerekmez.
          </Note>
          <Button variant="ghost" onClick={() => navigate('/app')}>
            Egzersizden çık <ArrowRight size={15} />
          </Button>
        </aside>
        <Card className="exercise-card">
          {finished ? (
            <div className="exercise-complete">
              <span className="completion-icon">
                <Feather size={34} />
              </span>
              <Badge tone="mint">BİR PRATİĞİ TAMAMLADIN</Badge>
              <h2 ref={heading} tabIndex={-1}>
                Kendine alan açtın.
              </h2>
              <p>{decisions.find((d) => d.text === decision)?.feedback}</p>
              <div className="supportive-feedback">
                {credited
                  ? 'Bugünkü katılımın için +5 puan kazandın.'
                  : 'Bu haftanın iki puanlanan pratiği tamamlandı. Bu egzersiz de kaydedildi; ek puan verilmedi.'}
                <small>Puanlar kaygını veya iyileşmeni değil, katılımını gösterir.</small>
              </div>
              <ActionLink to="/app">
                Ana sayfaya dön <ArrowRight size={17} />
              </ActionLink>
              <Link to="/app/gunluk" className="text-link">
                İstersen günlüğüne de bakabilirsin
              </Link>
            </div>
          ) : (
            <>
              <Badge tone="mint">
                {step + 1}. ADIM · {stepTitles[step].toLocaleUpperCase('tr-TR')}
              </Badge>
              <h2 ref={heading} tabIndex={-1}>
                {
                  [
                    'Şu anda seni araştırmaya yönlendiren ne?',
                    'Aramadan önce, bir an dur.',
                    'Bu aramadan ne bekliyorsun?',
                    'Şimdi kendin için bir adım seç.',
                  ][step]
                }
              </h2>
              {step === 0 && (
                <>
                  <p>
                    Şu anda seni sağlıkla ilgili araştırma yapmaya yönlendiren şey nedir? Hastalık
                    veya belirti ayrıntısı paylaşmana gerek yok.
                  </p>
                  <fieldset className="choice-list">
                    <legend className="sr-only">Araştırma tetikleyicin</legend>
                    {triggers.map((t) => (
                      <label key={t} className={trigger === t ? 'selected' : ''}>
                        <input
                          type="radio"
                          name="trigger"
                          value={t}
                          checked={trigger === t}
                          onChange={() => setTrigger(t)}
                        />
                        <span>{t}</span>
                      </label>
                    ))}
                  </fieldset>
                  <div className="optional-rating">
                    <label htmlFor="exercise-anxiety">
                      Şu anki kaygı düzeyin <span>(isteğe bağlı)</span>
                    </label>
                    <select
                      id="exercise-anxiety"
                      value={anxiety ?? ''}
                      onChange={(e) =>
                        setAnxiety(e.target.value === '' ? null : Number(e.target.value))
                      }
                    >
                      <option value="">Paylaşmak istemiyorum</option>
                      {Array.from({ length: 11 }, (_, i) => (
                        <option key={i} value={i}>
                          {i}
                          {i === 0 ? ' · Hiç yok' : i === 10 ? ' · Çok yüksek' : ''}
                        </option>
                      ))}
                    </select>
                    {anxiety !== null && (
                      <input
                        type="range"
                        min="0"
                        max="10"
                        value={anxiety}
                        aria-label="Kaygı düzeyini ayarla"
                        onChange={(e) => setAnxiety(Number(e.target.value))}
                      />
                    )}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <p>
                    Şu anda bilgi edinmeye mi, yoksa kaygını azaltmaya mı çalışıyorsun? Bu soruyu
                    bir an düşünmek için kendine alan açabilirsin.
                  </p>
                  <div className={`timer-circle ${running ? 'running' : ''}`}>
                    <span>
                      {String(Math.floor(seconds / 60)).padStart(2, '0')}:
                      {String(seconds % 60).padStart(2, '0')}
                    </span>
                    <small>
                      {seconds === 0 ? 'Hazır olduğunda devam et' : 'İsteğe bağlı duraklama'}
                    </small>
                  </div>
                  <div className="timer-controls">
                    <Button
                      variant="secondary"
                      onClick={() => setRunning(!running)}
                      disabled={seconds === 0}
                    >
                      {running ? <Pause size={17} /> : <Play size={17} />}
                      {running ? 'Durdur' : seconds === 60 ? 'Başlat' : 'Sürdür'}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setRunning(false)
                        setSeconds(60)
                      }}
                    >
                      <RotateCcw size={16} /> Sıfırla
                    </Button>
                  </div>
                  <Note>
                    Bu bir bekleme zorunluluğu değil. {mode === 'demo' ? 'Demoda da ' : ''}
                    zamanlayıcıyı başlatmadan atlayabilir veya devam edebilirsin.
                  </Note>
                </>
              )}
              {step === 2 && (
                <>
                  <p>
                    Doğru veya yanlış cevap yok. Şu andaki ihtiyacını düşünerek sana en yakın yanıtı
                    seç.
                  </p>
                  <div className="reflection-fields">
                    {reflections.map((q, i) => (
                      <fieldset key={q.question}>
                        <legend>{q.question}</legend>
                        <div className="segmented-choices">
                          {q.options.map((o) => (
                            <label className={answers[i] === o ? 'selected' : ''} key={o}>
                              <input
                                type="radio"
                                name={`reflection-${i}`}
                                value={o}
                                checked={answers[i] === o}
                                onChange={() =>
                                  setAnswers((a) => a.map((v, j) => (j === i ? o : v)))
                                }
                              />
                              {o}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    ))}
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <p>İhtiyacına uygun olanı seç. Her karar geçerli; bu seçim puanını etkilemez.</p>
                  <fieldset className="choice-list">
                    <legend className="sr-only">Sonraki adımın</legend>
                    {decisions.map((d) => (
                      <label key={d.text} className={decision === d.text ? 'selected' : ''}>
                        <input
                          type="radio"
                          name="decision"
                          value={d.text}
                          checked={decision === d.text}
                          onChange={() => setDecision(d.text)}
                        />
                        <span>{d.text}</span>
                      </label>
                    ))}
                  </fieldset>
                  {decision && (
                    <div className="decision-feedback">
                      <CircleHelp size={19} />
                      <p>{decisions.find((d) => d.text === decision)?.feedback}</p>
                    </div>
                  )}
                </>
              )}
              <div className="exercise-controls">
                <Button
                  variant="ghost"
                  disabled={step === 0}
                  onClick={() => {
                    setRunning(false)
                    setStep(step - 1)
                  }}
                >
                  <ArrowLeft size={16} /> Geri
                </Button>
                <div>
                  {step === 1 && (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setRunning(false)
                        setStep(2)
                      }}
                    >
                      Atla
                    </Button>
                  )}
                  <Button
                    disabled={
                      step === 0
                        ? !trigger
                        : step === 2
                          ? answers.some((a) => !a)
                          : step === 3
                            ? !decision
                            : false
                    }
                    onClick={() => {
                      if (step === 3) finish()
                      else {
                        setRunning(false)
                        setStep(step + 1)
                      }
                    }}
                  >
                    {step === 3 ? 'Egzersizi tamamla' : 'Devam et'} <ArrowRight size={16} />
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>
      </div>
    </>
  )
}
