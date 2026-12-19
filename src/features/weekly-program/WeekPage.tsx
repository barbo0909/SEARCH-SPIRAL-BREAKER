import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Flag,
  Leaf,
  LockKeyhole,
} from 'lucide-react'
import { ActionLink, Badge, Button, Card, Note, PageHeading } from '../../components/ui'
import { useApp } from '../../hooks/useApp'
import { program, reflectionLabels, reflectionQuestions } from '../../data/program'
import { localDate } from '../../lib/dates'
import { completeReflection, completeTask } from '../intervention/logic'
import type { WeekContent } from '../../types'
import { weeklyPoints } from '../rewards/rewards'

function Task({ content }: { content: WeekContent }) {
  const { state, update } = useApp()
  const stored = state.tasks[content.week]
  const [answers, setAnswers] = useState<string[]>(
    stored?.length === content.questions.length &&
      stored.every((a, i) => content.questions[i].options.includes(a))
      ? stored
      : content.questions.map(() => ''),
  )
  const [submitted, setSubmitted] = useState(false)
  return (
    <Card className="lesson-panel">
      <div className="section-heading">
        <span className="icon-bubble">
          <Flag size={24} />
        </span>
        <Badge tone="mint">
          {stored ? 'Tamamlandı · Puan bir kez verilir' : '+5 katılım puanı'}
        </Badge>
      </div>
      <h2>{content.taskTitle}</h2>
      <p className="scenario">{content.scenario}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (answers.every(Boolean)) {
            update(
              (s) => completeTask(s, content.week, answers, localDate()),
              'Haftalık mini görevi tamamladın.',
            )
            setSubmitted(true)
          }
        }}
      >
        {content.questions.map((q, i) => (
          <div className="task-question" key={q.label}>
            <label htmlFor={`task-question-${i}`}>
              {i + 1}. {q.label}
            </label>
            <select
              required
              id={`task-question-${i}`}
              value={answers[i] ?? ''}
              onChange={(e) => {
                setSubmitted(false)
                setAnswers((a) => a.map((v, j) => (i === j ? e.target.value : v)))
              }}
            >
              <option value="" disabled>
                Bir seçenek belirle
              </option>
              {q.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            {submitted && q.explanation && (
              <p className="answer-explanation">
                <Leaf size={15} />
                {q.explanation}
              </p>
            )}
          </div>
        ))}
        {submitted && (
          <div className="saved-message" role="status">
            <Check size={17} />
            {content.week === 4
              ? 'Planın kaydedildi. Sana uydukça değiştirebilirsin.'
              : 'Yanıtların kaydedildi. Önemli olan bu beceriyi denemeye alan açman.'}
          </div>
        )}
        <div className="task-footer">
          <small>
            Yanıtın ne olursa olsun katılımın değerlidir. Bu görevden haftada bir kez puan
            kazanılır.
          </small>
          <Button type="submit">
            {stored
              ? 'Yanıtları güncelle'
              : content.week === 4
                ? 'Planımı kaydet'
                : 'Görevi tamamla'}{' '}
            <ArrowRight size={16} />
          </Button>
        </div>
      </form>
    </Card>
  )
}
function Reflection({ content }: { content: WeekContent }) {
  const { state, update } = useApp()
  const [answers, setAnswers] = useState<number[]>(state.reflections[content.week] ?? [0, 0, 0, 0])
  const [saved, setSaved] = useState(false)
  return (
    <Card className="lesson-panel">
      <div className="section-heading">
        <span className="icon-bubble">
          <BookOpen size={24} />
        </span>
        <Badge tone="mint">
          {state.reflections[content.week]
            ? 'Tamamlandı · Puan bir kez verilir'
            : '+5 katılım puanı'}
        </Badge>
      </div>
      <h2>Bu hafta kendinle nasıl bir yol aldın?</h2>
      <p>
        Doğru veya yanlış yanıt yok. “Bu hafta zorlandım” yanıtı da geçerli; tüm yanıtlar katılım
        için aynı puanı kazandırır.
      </p>
      <Note>
        Araştırma ekibi tarafından tasarlanmış geri bildirim formudur; doğrulanmış psikometrik ölçek
        değildir. Tanı koymaz ve ölçek puanı hesaplanmaz.
      </Note>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (answers.every((a) => a > 0)) {
            update(
              (s) => completeReflection(s, content.week, answers, localDate()),
              'Haftalık öz değerlendirmeyi tamamladın.',
            )
            setSaved(true)
          }
        }}
        className="weekly-reflection"
      >
        {reflectionQuestions.map((q, i) => (
          <fieldset key={q}>
            <legend>
              {i + 1}. {q}
            </legend>
            <div className="likert-choices">
              {reflectionLabels.map((label, j) => (
                <label key={label} className={answers[i] === j + 1 ? 'selected' : ''}>
                  <input
                    type="radio"
                    name={`weekly-${i}`}
                    value={j + 1}
                    required
                    checked={answers[i] === j + 1}
                    onChange={() => {
                      setAnswers((a) => a.map((v, k) => (k === i ? j + 1 : v)))
                      setSaved(false)
                    }}
                  />
                  <span>{j + 1}</span>
                  <small>{label}</small>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        {saved && (
          <div className="saved-message" role="status">
            <Check size={17} />
            Yanıtların kaydedildi. Bu haftaya dönüp bakmaya alan açtın.
          </div>
        )}
        <div className="task-footer">
          <small>Yanıtlarını güncelleyebilirsin. Tekrar kaydetmek ek puan kazandırmaz.</small>
          <Button type="submit">
            {state.reflections[content.week] ? 'Yanıtları güncelle' : 'Değerlendirmeyi kaydet'}{' '}
            <ArrowRight size={16} />
          </Button>
        </div>
      </form>
    </Card>
  )
}
export default function WeekPage() {
  const { week: weekParam } = useParams()
  const { state, mode, week } = useApp()
  const location = useLocation()
  const content = program.find((w) => String(w.week) === weekParam)
  if (!content)
    return (
      <Card>
        <h1>Bu hafta bulunamadı.</h1>
        <ActionLink to="/app/program">Programa dön</ActionLink>
      </Card>
    )
  if (mode !== 'demo' && content.week > week)
    return (
      <Card className="locked-page">
        <LockKeyhole size={35} />
        <h1>Bu hafta zamanı geldiğinde açılacak.</h1>
        <p>Her hafta program başlangıcından itibaren yedi gün arayla erişilebilir olur.</p>
        <ActionLink to="/app/program">Programa dön</ActionLink>
      </Card>
    )
  const tab =
    location.hash === '#gorev'
      ? 'gorev'
      : location.hash === '#degerlendirme'
        ? 'degerlendirme'
        : 'icerik'
  return (
    <>
      <Link to="/app/program" className="text-link back-link">
        <ArrowLeft size={16} /> Dört haftalık program
      </Link>
      <PageHeading
        eyebrow={`${content.week}. HAFTA · ${content.short.toLocaleUpperCase('tr-TR')}`}
        title={content.title}
        description={content.aim}
        action={
          <Badge tone="mint">{weeklyPoints(state.rewards, content.week)} / 20 katılım puanı</Badge>
        }
      />
      <nav className="week-tabs" aria-label="Hafta bölümleri">
        {[
          { id: 'icerik', label: 'Haftanın içeriği', icon: BookOpen },
          { id: 'gorev', label: 'Mini görev', icon: Flag },
          { id: 'degerlendirme', label: 'Öz değerlendirme', icon: Leaf },
        ].map((t) => (
          <Link
            key={t.id}
            to={`#${t.id}`}
            aria-current={tab === t.id ? 'page' : undefined}
            className={tab === t.id ? 'active' : ''}
          >
            <t.icon size={17} />
            {t.label}
          </Link>
        ))}
      </nav>
      <div key={`${content.week}-${tab}`} id={tab}>
        {tab === 'gorev' ? (
          <Task content={content} />
        ) : tab === 'degerlendirme' ? (
          <Reflection content={content} />
        ) : (
          <div className="lesson-layout">
            <div>
              <Card className="lesson-panel">
                <span className="eyebrow">BU HAFTA BİRLİKTE KEŞFEDECEKLERİMİZ</span>
                <h2>Biraz bilgi, yeni bir bakış.</h2>
                <div className="lesson-topics">
                  {content.topics.map((topic, i) => (
                    <details key={topic.title} open={i === 0}>
                      <summary>
                        <span>0{i + 1}</span>
                        {topic.title}
                        <ChevronDown size={18} />
                      </summary>
                      <p>{topic.body}</p>
                    </details>
                  ))}
                </div>
                <ActionLink to={`#gorev`} variant="secondary">
                  Mini görevle dene <ArrowRight size={16} />
                </ActionLink>
              </Card>
              <Note>
                Bu içerik psikoeğitim amaçlıdır. Psikolojik veya tıbbi tedavinin yerini almaz;
                gerektiğinde yardım almanı ertelemez.
              </Note>
            </div>
            <Card className="workshop-card">
              <span className="icon-bubble warm">
                <Clock3 size={24} />
              </span>
              <h2>Atölyeye bir bakış</h2>
              <p>60 dakikalık yüz yüze atölye ile bağlantılı içerik özeti.</p>
              <ol>
                {content.workshop.map((w) => (
                  <li key={w.title}>
                    <span>{w.minutes} dk</span>
                    <strong>{w.title}</strong>
                  </li>
                ))}
              </ol>
              <div className="workshop-goal">
                <Flag size={19} />
                <strong>Haftalık odağın</strong>
                <p>{content.goal}</p>
              </div>
              {content.week === 1 && (
                <ActionLink to="/app/degerlendirme/baslangic" variant="ghost">
                  Başlangıç değerlendirmesi <ArrowRight size={15} />
                </ActionLink>
              )}
              {content.week === 4 && (
                <ActionLink to="/app/degerlendirme/bitis" variant="ghost">
                  Bitiş değerlendirmesi <ArrowRight size={15} />
                </ActionLink>
              )}
            </Card>
          </div>
        )}
      </div>
    </>
  )
}
