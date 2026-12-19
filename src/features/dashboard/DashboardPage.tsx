import {
  ArrowRight,
  BookOpen,
  Check,
  CircleCheck,
  Clock3,
  Compass,
  Feather,
  Flag,
  Leaf,
  NotebookPen,
  Sparkles,
  Sprout,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  ActionLink,
  Badge,
  Card,
  CheckLine,
  PageHeading,
  Progress,
  SpiralArt,
} from '../../components/ui'
import { useApp } from '../../hooks/useApp'
import { program } from '../../data/program'
import { formatDate, localDate, weekForDate } from '../../lib/dates'
import { totalPoints, weeklyPoints } from '../rewards/rewards'
import { formatNumber, mean } from '../analytics/analytics'
import { TrendChart } from '../analytics/Charts'

export default function DashboardPage() {
  const { state, mode, week } = useApp()
  const current = program[week - 1]
  const points = weeklyPoints(state.rewards, week)
  const logs = state.logs.filter((l) => weekForDate(state.startedAt, l.date) === week)
  const exercises = state.exercises.filter((e) => e.week === week).length
  const completed =
    Math.min(exercises, 2) + Number(!!state.tasks[week]) + Number(!!state.reflections[week])
  const todayLog = state.logs.find((l) => l.date === localDate())
  const metrics = [
    {
      label: 'Haftalık katılım puanın',
      value: points,
      unit: '/ 20',
      icon: Sparkles,
      footer: 'Her pratik, kendine bir katkı',
    },
    {
      label: 'Tamamlanan aktiviteler',
      value: completed,
      unit: '/ 4',
      icon: CircleCheck,
      footer: '2 egzersiz · 1 görev · 1 değerlendirme',
    },
    {
      label: 'Günlük kayıtların',
      value: logs.length,
      unit: 'gün',
      icon: NotebookPen,
      footer: 'Bu haftaki öz bildirimlerin',
    },
    {
      label: 'Ortalama araştırma süren',
      value: formatNumber(mean(logs.map((l) => l.minutes))),
      unit: logs.length ? 'dk / gün' : '',
      icon: Clock3,
      footer: 'Yalnızca kayıtlı günler üzerinden',
    },
  ]
  return (
    <>
      <PageHeading
        eyebrow="BUGÜN, KENDİNE BİR ALAN AÇ"
        title="Yeniden merhaba."
        description="Küçük bir farkındalık, daha dengeli bir günün başlangıcı olabilir."
        action={
          <span className="date-chip">
            {formatDate(localDate())}
            <span className="tiny-dot" />
            {week}. hafta
          </span>
        }
      />
      <section className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <Badge>
            <span className="tiny-dot" /> BİR AN DURAKLA
          </Badge>
          <h2>
            Bir aramadan önce,
            <br />
            kendine alan aç.
          </h2>
          <p>
            Arama isteğini fark et. Bir nefeslik duraklamayla
            <br className="desktop-only" /> bir sonraki adımını bilinçli seç.
          </p>
          <ActionLink to="/app/egzersiz">
            Araştırma dürtüsü hissediyorum <ArrowRight size={18} />
          </ActionLink>
          <span className="hero-small-note">
            <Feather size={14} /> 4 küçük adım · Kendi hızında · İsteğe bağlı
          </span>
        </div>
        <SpiralArt small />
        <span className="hero-corner-note">Fark et. Durakla. Yeniden seç.</span>
      </section>
      <div className="stats-grid">
        {metrics.map((m) => (
          <Card key={m.label} className="stat-card">
            <div className="stat-top">
              <span>{m.label}</span>
              <span className="stat-icon">
                <m.icon size={18} strokeWidth={1.6} />
              </span>
            </div>
            <div className="stat-value">
              {m.value}
              <span>{m.unit}</span>
            </div>
            <p>{m.footer}</p>
          </Card>
        ))}
      </div>
      <div className="dashboard-middle">
        <Card className="dashboard-chart">
          <div className="section-heading">
            <div>
              <span className="eyebrow">KAYITLARINA BİR BAKIŞ</span>
              <h2>Araştırma alışkanlıkların</h2>
            </div>
            <Link className="text-link" to="/app/ilerlemem">
              Tümünü gör <ArrowRight size={15} />
            </Link>
          </div>
          <div className="chart-summary">
            <span className="chart-legend-dot" />
            <span>
              Ortalama günlük araştırma süresi <span className="muted">(dakika)</span>
            </span>
            {mode === 'demo' && <Badge tone="warm">Simülasyon</Badge>}
          </div>
          <TrendChart state={state} compact />
        </Card>
        <Card className="journey-card">
          <div className="section-heading">
            <h2>Yolculuğun</h2>
            <Compass size={20} strokeWidth={1.5} />
          </div>
          <p>Dört haftada, yeni bir bakış.</p>
          <div className="journey-weeks">
            {program.map((w) => {
              const done = weeklyPoints(state.rewards, w.week) === 20
              const available = mode === 'demo' || w.week <= week
              return (
                <div className={`journey-week ${w.week === week ? 'current' : ''}`} key={w.week}>
                  <span className={`journey-number ${done ? 'complete' : ''}`}>
                    {done ? <Check size={15} /> : `0${w.week}`}
                  </span>
                  <div>
                    <span>
                      {w.week}. HAFTA{' '}
                      {w.week === week && <span className="current-label">ŞU ANDA</span>}
                    </span>
                    {available ? (
                      <Link to={`/app/program/${w.week}`}>{w.title}</Link>
                    ) : (
                      <strong>{w.title}</strong>
                    )}
                  </div>
                  {available && (
                    <Link aria-label={`${w.week}. haftayı aç`} to={`/app/program/${w.week}`}>
                      <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
          <div className="journey-progress">
            <div>
              <span>Program katılımı</span>
              <strong>
                {totalPoints(state.rewards)} <span>/ 80 puan</span>
              </strong>
            </div>
            <Progress
              value={(totalPoints(state.rewards) / 80) * 100}
              label="Program katılım puanı"
            />
            <small>Bir iyileşme skoru değil, katılımının bir yansıması.</small>
          </div>
        </Card>
      </div>
      <div className="section-heading lower-heading">
        <div>
          <span className="eyebrow">KÜÇÜK ADIMLARLA DEVAM ET</span>
          <h2>Bu hafta sana neler iyi gelebilir?</h2>
        </div>
        <Badge tone="mint">
          {week}. Hafta · {current.title}
        </Badge>
      </div>
      <div className="dashboard-actions">
        <Card className="goal-card">
          <span className="icon-bubble">
            <Flag size={21} strokeWidth={1.5} />
          </span>
          <span className="eyebrow">HAFTALIK ODAĞIN</span>
          <h3>{current.goal}</h3>
          <div className="goal-checks">
            <CheckLine done={exercises >= 2}>İki beceri pratiğini dene</CheckLine>
            <CheckLine done={!!state.tasks[week]}>Mini göreve alan aç</CheckLine>
            <CheckLine done={!!state.reflections[week]}>Haftana dönüp bak</CheckLine>
          </div>
          <Link className="text-link" to={`/app/program/${week}`}>
            Haftayı keşfet <ArrowRight size={16} />
          </Link>
        </Card>
        <Card className="mini-task-card">
          <div className="section-heading">
            <span className="icon-bubble warm">
              <Sprout size={21} strokeWidth={1.5} />
            </span>
            <Badge tone="warm">+5 katılım puanı</Badge>
          </div>
          <span className="eyebrow">HAFTALIK MİNİ GÖREV</span>
          <h3>{current.taskTitle}</h3>
          <p>
            {week === 4
              ? 'Öğrendiklerini sana uygun, esnek bir plana dönüştür. Küçük bir adım seçmen yeterli.'
              : 'Kurgu bir senaryo üzerinden bu haftanın becerisini keşfet.'}
          </p>
          <ActionLink to={`/app/program/${week}#gorev`} variant="secondary">
            {state.tasks[week] ? 'Planını görüntüle' : 'Mini göreve başla'} <ArrowRight size={16} />
          </ActionLink>
        </Card>
        <Card className="reflection-card">
          <div className="section-heading">
            <span className="icon-bubble">
              <BookOpen size={21} strokeWidth={1.5} />
            </span>
            <Badge>+5 katılım puanı</Badge>
          </div>
          <span className="eyebrow">HAFTANA DÖNÜP BAK</span>
          <h3>Biraz düşün, kendini dinle.</h3>
          <p>
            Bu hafta neyi fark ettin, neyi denedin? Zorlanmış olman da bu yolculuğun bir parçası.
          </p>
          <ActionLink to={`/app/program/${week}#degerlendirme`} variant="ghost">
            {state.reflections[week] ? 'Yanıtlarını görüntüle' : 'Öz değerlendirmeyi aç'}{' '}
            <ArrowRight size={16} />
          </ActionLink>
        </Card>
      </div>
      <section className="daily-nudge">
        <span className="icon-bubble">
          <NotebookPen size={22} strokeWidth={1.5} />
        </span>
        <div>
          <h3>{todayLog ? 'Bugünün kaydı burada.' : 'Bugün kendinle kısa bir kontrol yap.'}</h3>
          <p>
            {todayLog
              ? `${todayLog.minutes} dakika araştırma · ${todayLog.repeats} tekrarlayan arama. İstersen kaydını düzenleyebilirsin.`
              : 'Arama alışkanlıklarını birkaç küçük soruyla gözlemle. Paylaşmak istemediklerini boş bırakabilirsin.'}
          </p>
        </div>
        <ActionLink to="/app/gunluk" variant="secondary">
          {todayLog ? 'Kaydı görüntüle' : 'Günlüğe kayıt ekle'} <ArrowRight size={16} />
        </ActionLink>
      </section>
      <div className="gentle-reminder">
        <Leaf size={17} /> İlerlemenin tek bir şekli yok. Bugünkü katılımın, olduğu hâliyle değerli.
      </div>
    </>
  )
}
