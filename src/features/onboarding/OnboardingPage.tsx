import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Fingerprint,
  Leaf,
  ShieldCheck,
} from 'lucide-react'
import { Badge, Brand, Button, Progress } from '../../components/ui'
import { useApp } from '../../hooks/useApp'

const steps = [
  {
    icon: Leaf,
    title: 'Bir arama, yeni bir aramaya mı dönüşüyor?',
    description:
      'Sağlıkla ilgili aramaların tekrarlayıcı hâle gelmesi ve kaygıyla birlikte sürmesi siberkondri kavramıyla ele alınır. Burada bir etiket edinmek için değil, alışkanlıklarını fark etmek için varsın.',
    detail:
      'Her sağlık araştırması siberkondri değildir. Bilgi aramak ve gerektiğinde yardım istemek geçerli ihtiyaçlardır.',
  },
  {
    icon: BookOpen,
    title: 'Dört hafta, dört yeni bakış.',
    description:
      'Döngünü tanı, bilgiyi değerlendir, alternatif davranışları dene ve kendine esnek bir plan oluştur. Her hafta bir atölye özeti, mini görev ve öz değerlendirme seni bekliyor.',
    detail:
      'Puanlar yalnızca katılımını gösterir. Daha az kaygı duymak veya daha az araştırmak puan kazanmanın koşulu değildir.',
  },
  {
    icon: ShieldCheck,
    title: 'Burası bir farkındalık alanı.',
    description:
      'Bu akademik prototip tanı koymaz, hastalık olasılığı hesaplamaz ve psikolojik ya da tıbbi tedavi sunmaz. Bir sağlık profesyonelinin değerlendirmesinin yerine geçmez.',
    detail:
      'Tıbbi yardım almak istiyorsan uygulamadaki hiçbir egzersizi veya zamanlayıcıyı beklemen gerekmez.',
  },
  {
    icon: Fingerprint,
    title: 'Verilerin hakkında söz senin.',
    description:
      'Adın, iletişim bilgilerin, hastalık veya belirti ayrıntıların istenmez. Arama geçmişin takip edilmez. Girdiğin kayıtlar harici bir servise gönderilmez.',
    detail:
      'Ayarlar’dan uygulamaya ait tüm yerel verileri dilediğin zaman silebilir ve her ekrandan çıkış yapabilirsin.',
  },
  {
    icon: Check,
    title: 'Kendi hızında başlayabilirsin.',
    description:
      'Büyük bir değişim hedeflemek zorunda değilsin. Bugün bir tetikleyiciyi fark etmek veya yalnızca programı keşfetmek de bir başlangıç.',
    detail: 'Kayıt tutmadığın günler sıfır olarak hesaplanmaz. İstediğin zaman ara verebilirsin.',
  },
]
export default function OnboardingPage() {
  const { mode, state, preference, setPreference, update, exit } = useApp()
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  if (!mode) return <Navigate to="/" replace />
  if (state.onboarded) return <Navigate to="/app" replace />
  const content = steps[step]
  return (
    <div className="onboarding-page">
      <header>
        <Brand />
        <Button
          variant="ghost"
          onClick={() => {
            exit()
            navigate('/')
          }}
        >
          Tanıtımdan çık
        </Button>
      </header>
      <main className="onboarding-card">
        <div className="section-heading">
          <Badge tone="mint">{mode === 'demo' ? 'Demo · Kurgu veriler' : 'Kişisel kullanım'}</Badge>
          <span className="muted">{step + 1} / 5</span>
        </div>
        <Progress value={(step + 1) * 20} label="Tanıtım ilerlemesi" />
        <span className="onboarding-icon">
          <content.icon size={34} strokeWidth={1.5} />
        </span>
        <h1 tabIndex={-1}>{content.title}</h1>
        <p className="onboarding-description">{content.description}</p>
        <div className="onboarding-detail">{content.detail}</div>
        {step === 3 &&
          (mode === 'demo' ? (
            <div className="note">
              Demo kayıtları bu tarayıcıda ayrı bir alanda saklanır. Gördüğün tüm örnek veriler
              kurgusaldır.
            </div>
          ) : (
            <fieldset className="storage-options">
              <legend>Verilerimi nasıl saklamak istiyorum?</legend>
              <label className={preference === 'session' ? 'selected' : ''}>
                <input
                  type="radio"
                  name="storage"
                  value="session"
                  checked={preference === 'session'}
                  onChange={() => setPreference('session')}
                />
                <span>
                  <strong>Yalnızca bu oturumda</strong>
                  <small>Bu sekme kapanınca kayıtlar silinir.</small>
                </span>
              </label>
              <label className={preference === 'local' ? 'selected' : ''}>
                <input
                  type="radio"
                  name="storage"
                  value="local"
                  checked={preference === 'local'}
                  onChange={() => setPreference('local')}
                />
                <span>
                  <strong>Bu tarayıcıda sakla</strong>
                  <small>
                    Bu cihazın tarayıcısında, şifrelenmeden saklanır. Paylaşılan cihazda oturum
                    seçeneğini kullanabilirsin.
                  </small>
                </span>
              </label>
            </fieldset>
          ))}
        <div className="onboarding-controls">
          <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ArrowLeft size={17} /> Geri
          </Button>
          <Button
            onClick={() => {
              if (step < 4) setStep(step + 1)
              else {
                update((s) => ({ ...s, onboarded: true }))
                navigate('/app')
              }
            }}
          >
            {step === 4 ? 'Programa başla' : 'Devam et'} <ArrowRight size={17} />
          </Button>
        </div>
      </main>
      <p className="onboarding-footer">Küçük adımlar için güvenli bir alan.</p>
    </div>
  )
}
