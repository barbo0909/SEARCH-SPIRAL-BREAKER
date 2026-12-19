import { ArrowRight, Check, Clock3, LockKeyhole, Route, Sprout } from 'lucide-react'
import { ActionLink, Badge, Card, Note, PageHeading, Progress } from '../../components/ui'
import { useApp } from '../../hooks/useApp'
import { program } from '../../data/program'
import { addDays, formatDate } from '../../lib/dates'
import { weeklyPoints, totalPoints } from '../rewards/rewards'

export default function ProgramPage() {
  const { state, mode, week } = useApp()
  return (
    <>
      <PageHeading
        eyebrow="DÖRT HAFTALIK BİR FARKINDALIK YOLCULUĞU"
        title="Kendi dengene doğru."
        description="Her hafta yeni bir bakış, küçük bir pratik ve kendine açılan bir alan."
      />
      <Card className="program-overview">
        <span className="icon-bubble">
          <Route size={25} />
        </span>
        <div>
          <h2>{week}. haftadasın. Kendi hızında devam et.</h2>
          <p>
            Program başlangıcı: {formatDate(state.startedAt)} · Haftalar yedişer gün arayla açılır.
          </p>
          <Progress value={(totalPoints(state.rewards) / 80) * 100} label="Program katılımı" />
        </div>
        <strong>
          {totalPoints(state.rewards)}
          <small>/ 80 katılım puanı</small>
        </strong>
      </Card>
      {mode === 'demo' && (
        <Note>
          Örnek / Simülasyon verisi · Demoda dört haftayı da gezebilir, görevleri ve puanlamayı
          deneyebilirsin.
        </Note>
      )}
      <div className="program-week-list">
        {program.map((w) => {
          const available = mode === 'demo' || w.week <= week
          const points = weeklyPoints(state.rewards, w.week)
          return (
            <Card className={`program-week-card ${w.week === week ? 'current' : ''}`} key={w.week}>
              <div className="program-number">
                0{w.week}
                <Sprout size={35} strokeWidth={1} />
              </div>
              <div className="program-week-content">
                <div className="section-heading">
                  <Badge tone={w.week === week ? 'mint' : ''}>
                    {w.week}. HAFTA {w.week === week ? '· ŞU ANDA' : ''}
                  </Badge>
                  <span className="duration">
                    <Clock3 size={15} /> 60 dk atölye + pratik
                  </span>
                </div>
                <h2>{w.title}</h2>
                <p>{w.aim}</p>
                <div className="topic-pills">
                  {w.topics.slice(0, 3).map((t) => (
                    <span key={t.title}>{t.title}</span>
                  ))}
                </div>
                <div className="program-week-bottom">
                  <span>
                    {points === 20 ? <Check size={16} /> : <span className="tiny-dot" />}
                    {points} / 20 katılım puanı
                  </span>
                  {available ? (
                    <ActionLink
                      to={`/app/program/${w.week}`}
                      variant={w.week === week ? 'primary' : 'secondary'}
                    >
                      Haftayı keşfet <ArrowRight size={16} />
                    </ActionLink>
                  ) : (
                    <span className="locked-week">
                      <LockKeyhole size={15} />{' '}
                      {formatDate(addDays(state.startedAt, (w.week - 1) * 7))} tarihinde açılır
                    </span>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
      <div className="gentle-reminder">
        Katılım puanları klinik iyileşme skoru değildir. Araştırma yapman, kaygı yaşaman veya tıbbi
        yardım alman puanını azaltmaz.
      </div>
    </>
  )
}
