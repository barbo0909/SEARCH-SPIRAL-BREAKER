import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Database,
  Fingerprint,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import { Badge, Button, Card, Modal, Note, PageHeading } from '../components/ui'
import { useApp } from '../hooks/useApp'
import { demoState } from '../data/demo'

export default function SettingsPage() {
  const { state, mode, preference, update, clearAll, exit } = useApp()
  const [confirmation, setConfirmation] = useState<'all' | 'demo' | 'points' | null>(null)
  const navigate = useNavigate()
  const confirmTitle =
    confirmation === 'all'
      ? 'Uygulamaya ait tüm veriler silinsin mi?'
      : confirmation === 'demo'
        ? 'Örnek demo yeniden yüklensin mi?'
        : 'Demo katılımı sıfırdan başlasın mı?'
  function confirm() {
    if (confirmation === 'all') {
      if (clearAll()) navigate('/')
    } else if (confirmation === 'demo') update(() => ({ ...demoState(), onboarded: true }))
    else if (confirmation === 'points')
      update((s) => ({ ...s, exercises: [], rewards: [], tasks: {}, reflections: {} }))
    setConfirmation(null)
  }
  return (
    <>
      <PageHeading
        eyebrow="BU ALANIN KONTROLÜ SENDE"
        title="Tercihlerin ve verilerin."
        description="Nasıl kullandığını bil, istediğin zaman ara ver veya kayıtlarını sil."
      />
      <div className="settings-grid">
        <Card>
          <span className="icon-bubble">
            <Fingerprint size={25} />
          </span>
          <h2>Kullanım alanın</h2>
          <Badge tone="mint">
            {mode === 'demo' ? 'Demo · Örnek / Simülasyon verisi' : 'Kişisel kullanım'}
          </Badge>
          <p>
            {mode === 'demo'
              ? 'Kurgusal dört haftalık kayıtlarla sunum ve keşif alanındasın. Burada yaptıkların kişisel kullanım verilerine eklenmez.'
              : 'Ad, iletişim bilgisi veya sağlık geçmişi paylaşmadan kullanıyorsun. Girdiğin kayıtlar yalnızca bu cihazda tutulur.'}
          </p>
          <div className="settings-info-row">
            <Database size={18} />
            <div>
              <strong>
                {preference === 'local'
                  ? 'Bu tarayıcıda saklanıyor'
                  : 'Yalnızca bu oturumda saklanıyor'}
              </strong>
              <small>
                {preference === 'local'
                  ? 'Kayıtlar bu tarayıcıda, şifrelenmeden saklanır. Cihaz değiştirdiğinde taşınmaz.'
                  : 'Bu sekme kapanınca oturum verileri silinir. Yenilemelerde korunur.'}
              </small>
            </div>
          </div>
          <p className="field-hint">
            Saklama tercihi kişisel kullanıma ilk girişte seçilir. Değiştirmek için verileri silip
            yeniden başlayabilirsin.
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              exit()
              navigate('/')
            }}
          >
            <LogOut size={16} /> Karşılama sayfasına dön
          </Button>
        </Card>
        <Card>
          <span className="icon-bubble">
            <ShieldCheck size={25} />
          </span>
          <h2>Gizlilik ve etik</h2>
          <ul className="privacy-list">
            <li>Tarayıcı geçmişin ve diğer sitelerde geçirdiğin süre izlenmez.</li>
            <li>Arama kelimeleri ve ziyaret ettiğin URL’ler toplanmaz.</li>
            <li>Kayıtlar harici servislere gönderilmez.</li>
            <li>Analitik, reklam veya üçüncü taraf izleme aracı kullanılmaz.</li>
            <li>Tanı, hastalık olasılığı veya klinik iyileşme puanı üretilmez.</li>
          </ul>
          <Note>
            Akademik prototiptir. Psikolojik veya tıbbi tedavinin yerine geçmez. Tıbbi yardım için
            uygulamada beklemen gerekmez.
          </Note>
        </Card>
      </div>
      {mode === 'demo' && (
        <Card className="settings-demo">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SUNUMA HAZIR BİR ALAN</span>
              <h2>Demoyu yeniden keşfet</h2>
              <p>İki seçenek de yalnızca demo alanını etkiler.</p>
            </div>
            <Badge tone="warm">Simülasyon</Badge>
          </div>
          <div className="demo-actions">
            <div>
              <strong>Puanlamayı sıfırdan dene</strong>
              <p>
                Örnek günlük kayıtlar ve 4. hafta konumu korunur. Egzersizler, görevler,
                değerlendirmeler ve puanlar sıfırlanır.
              </p>
              <Button variant="secondary" onClick={() => setConfirmation('points')}>
                Katılımı sıfırla <ArrowRight size={15} />
              </Button>
            </div>
            <div>
              <strong>Örnek demoyu yeniden yükle</strong>
              <p>
                Kurgusal dört haftalık grafikler ve 65 puanlı örnek katılım durumu geri gelir.
                Demoda eklediğin değişiklikler silinir.
              </p>
              <Button variant="secondary" onClick={() => setConfirmation('demo')}>
                <RotateCcw size={15} /> Demo verilerini sıfırla
              </Button>
            </div>
          </div>
        </Card>
      )}
      <Card className="delete-data-card">
        <div>
          <h2>Tüm yerel verilerimi sil</h2>
          <p>
            Bu uygulamanın demo ve kişisel kullanım kayıtlarını, oturum ve tarayıcı depolamasından
            sil. Diğer sitelerin verileri etkilenmez.
          </p>
          <span className="field-hint">
            Şu anki alan: {state.logs.length} günlük kayıt · {state.exercises.length} beceri pratiği
          </span>
        </div>
        <Button variant="secondary" onClick={() => setConfirmation('all')}>
          <Trash2 size={17} /> Tüm yerel verilerimi sil
        </Button>
      </Card>
      {confirmation && (
        <Modal title={confirmTitle} onClose={() => setConfirmation(null)}>
          <p>
            {confirmation === 'all'
              ? 'Demo ve kişisel alandaki tüm uygulama kayıtları bu tarayıcıdan silinecek. Bu işlem geri alınamaz.'
              : confirmation === 'demo'
                ? 'Demo alanındaki değişiklikler silinip kurgu örnek kayıtlar yeniden yüklenecek.'
                : 'Demo egzersizleri, görev yanıtları, öz değerlendirmeler ve puan kazanımları silinecek. Örnek günlük kayıtlar korunacak.'}
          </p>
          <div className="modal-actions">
            <Button variant="ghost" onClick={() => setConfirmation(null)}>
              Vazgeç
            </Button>
            <Button onClick={confirm}>
              {confirmation === 'all' ? 'Evet, tümünü sil' : 'Evet, sıfırla'}
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}
