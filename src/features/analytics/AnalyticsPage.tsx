import { ArrowRight, ChartNoAxesCombined, ClipboardList, Sparkles } from 'lucide-react'
import { ActionLink, Badge, Card, Note, PageHeading, Progress } from '../../components/ui'
import { useApp } from '../../hooks/useApp'
import { totalPoints } from '../rewards/rewards'
import { formatNumber, percentChange, summarize } from './analytics'
import { TrendChart } from './Charts'
import type { Metric } from './Charts'

const chartDefinitions: { metric: Metric; title: string; description: string }[] = [
  {
    metric: 'minutes',
    title: 'Araştırmaya ayırdığın süre',
    description: 'Haftalara göre ortalama günlük süre · dakika',
  },
  {
    metric: 'repeats',
    title: 'Tekrarlayan aramalar',
    description: 'Kaydedilen günlerdeki toplam tekrar sayısı',
  },
  {
    metric: 'anxiety',
    title: 'Kaygı düzeyine bir bakış',
    description: 'İsteğe bağlı öz bildirimlerin ortalaması · 0–10',
  },
  {
    metric: 'exercises',
    title: 'Beceri pratiklerin',
    description: 'Puan kotasından bağımsız, tamamlanan tüm egzersizler',
  },
  {
    metric: 'tasks',
    title: 'Haftana ayırdığın alan',
    description: 'Mini görev ve öz değerlendirme · haftada 0–2',
  },
  {
    metric: 'points',
    title: 'Katılım puanların',
    description: 'Haftalık en fazla 20 · program boyunca en fazla 80',
  },
]
export default function AnalyticsPage() {
  const { state, mode } = useApp()
  const summary = summarize(state)
  const [first, , , last] = summary
  const sufficient = first.days >= 3 && last.days >= 3
  const change = sufficient ? percentChange(first.minutes, last.minutes) : null
  const points = totalPoints(state.rewards)
  return (
    <>
      <PageHeading
        eyebrow="KAYITLARINA MERAKLA BAK"
        title="İlerlemene bir bakış."
        description="Bir başarı yarışı değil; denediğin becerilerin ve öz bildirimlerinin bir yansıması."
        action={mode === 'demo' ? <Badge tone="warm">Örnek / Simülasyon verisi</Badge> : undefined}
      />
      <Note>
        Grafikler manuel öz bildirimlere ve uygulama içi etkinliklere dayanır. Eksik günler sıfır
        sayılmaz, eksik kaygı yanıtları ortalamaya alınmaz. Puanlar klinik iyileşmeyi göstermez.
      </Note>
      <div className="analytics-overview">
        <Card className="participation-card">
          <span className="icon-bubble">
            <Sparkles size={23} />
          </span>
          <div>
            <h2>Katılımına ayırdığın alan</h2>
            <p>İki egzersiz + mini görev + öz değerlendirme = haftada en fazla 20 puan.</p>
            <Progress value={(points / 80) * 100} label="Toplam katılım puanı" />
          </div>
          <strong>
            {points}
            <span>/ 80</span>
          </strong>
        </Card>
        <Card className="practice-count">
          <ChartNoAxesCombined size={23} />
          <strong>{state.exercises.length}</strong>
          <span>tamamlanan beceri pratiği</span>
        </Card>
      </div>
      <Card className="comparison-card">
        <div className="section-heading">
          <div>
            <span className="eyebrow">BAŞLANGIÇTAN BUGÜNE</span>
            <h2>İlk hafta ve son hafta</h2>
          </div>
          <Badge>Öz bildirime dayalı karşılaştırma</Badge>
        </div>
        <div className="comparison-values">
          <div>
            <span>1. hafta · {first.days} kayıtlı gün</span>
            <strong>
              {formatNumber(first.minutes)}
              <small>{first.minutes !== null && ' dk / gün'}</small>
            </strong>
          </div>
          <ArrowRight size={23} />
          <div>
            <span>4. hafta · {last.days} kayıtlı gün</span>
            <strong>
              {formatNumber(last.minutes)}
              <small>{last.minutes !== null && ' dk / gün'}</small>
            </strong>
          </div>
          <div className="percent-change">
            <span>Ortalama sürede değişim</span>
            <strong>
              {change === null
                ? 'Hesaplanamıyor'
                : `${formatNumber(Math.abs(change))}% ${change > 0 ? 'daha düşük' : change < 0 ? 'daha yüksek' : 'değişim'}`}
            </strong>
          </div>
        </div>
        <p className="field-hint">
          {!sufficient
            ? 'Karşılaştırma için 1. ve 4. haftada en az üçer günlük kayıt gerekir.'
            : first.minutes === 0
              ? 'Başlangıç değeri sıfır olduğu için yüzdelik değişim hesaplanmaz.'
              : 'Formül: ((ilk hafta − son hafta) / ilk hafta) × 100. Süre değişimi tek başına iyileşme kanıtı değildir.'}{' '}
          Kayıt sayıları farklı olduğunda karşılaştırmayı dikkatle yorumla.
        </p>
      </Card>
      <div className="analytics-charts">
        {chartDefinitions.map((chart) => (
          <Card key={chart.metric}>
            <div className="section-heading">
              <div>
                <h2>{chart.title}</h2>
                <p>{chart.description}</p>
              </div>
              {mode === 'demo' && <Badge tone="warm">Simülasyon</Badge>}
            </div>
            <TrendChart state={state} metric={chart.metric} />
          </Card>
        ))}
      </div>
      <Card className="assessment-links">
        <span className="icon-bubble">
          <ClipboardList size={25} />
        </span>
        <div>
          <h2>Ön test ve son test</h2>
          <p>
            {mode === 'demo'
              ? 'Kurgu ön test: 42 · Kurgu son test: 30. Yalnızca arayüz simülasyonu; ölçekten hesaplanmadı ve klinik anlam taşımaz.'
              : 'Yetkili araştırma süreci dışında ölçek maddeleri sunulmaz veya ölçek puanı hesaplanmaz.'}
          </p>
        </div>
        <div>
          <ActionLink to="/app/degerlendirme/baslangic" variant="secondary">
            Başlangıç <ArrowRight size={15} />
          </ActionLink>
          <ActionLink to="/app/degerlendirme/bitis" variant="secondary">
            Bitiş <ArrowRight size={15} />
          </ActionLink>
        </div>
      </Card>
    </>
  )
}
