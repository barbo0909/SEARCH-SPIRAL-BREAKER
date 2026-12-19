import { ArrowLeft, ArrowRight, ClipboardList, LockKeyhole } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ActionLink, Badge, Card, Note, PageHeading } from '../../components/ui'
import { useApp } from '../../hooks/useApp'

export default function AssessmentPage() {
  const { phase } = useParams()
  const { mode } = useApp()
  if (phase !== 'baslangic' && phase !== 'bitis')
    return (
      <Card>
        <h1>Değerlendirme bulunamadı.</h1>
        <ActionLink to="/app/ilerlemem">İlerlememe dön</ActionLink>
      </Card>
    )
  const final = phase === 'bitis'
  return (
    <>
      <Link to="/app/ilerlemem" className="text-link back-link">
        <ArrowLeft size={16} /> İlerlememe dön
      </Link>
      <PageHeading
        eyebrow="ARAŞTIRMA TASARIMININ BİR PARÇASI"
        title={final ? 'Bitiş değerlendirmesi.' : 'Başlangıç değerlendirmesi.'}
        description="Araştırma ölçümleri ile uygulama katılım puanları ayrı tutulur."
      />
      <Card className="assessment-card">
        <span className="icon-bubble">
          <ClipboardList size={27} />
        </span>
        <h2>Ön test ve son test hakkında</h2>
        <p>
          Araştırma tasarımında CSS-12-TR ölçeğinin kullanılması planlanmaktadır. Ölçeğin maddeleri
          ve kullanım izinleri yetkili araştırma sürecinde doğrulanmadan bu uygulamaya
          eklenmemiştir.
        </p>
        <Note>
          Bu sürümde gerçek ölçek maddeleri sunulmaz, kişisel ölçek puanı hesaplanmaz ve tanı
          konmaz.
        </Note>
        {mode === 'demo' ? (
          <div className="simulated-assessment">
            <Badge tone="warm">Örnek / Simülasyon verisi</Badge>
            <h3>{final ? 'Kurgu son test puanı' : 'Kurgu ön test puanı'}</h3>
            <strong className="assessment-number">
              {final ? 30 : 42}
              <span>kurgu puan</span>
            </strong>
            <p>
              Bu sayı yalnızca sunum akışını göstermek için oluşturulmuştur. CSS-12-TR maddelerinden
              hesaplanmamıştır; klinik anlamı, eşik değeri veya geçerliği yoktur.
            </p>
            <ActionLink
              to={`/app/degerlendirme/${final ? 'baslangic' : 'bitis'}`}
              variant="secondary"
            >
              {final ? 'Kurgu ön testi görüntüle' : 'Kurgu son testi görüntüle'}{' '}
              <ArrowRight size={16} />
            </ActionLink>
          </div>
        ) : (
          <div className="assessment-placeholder">
            <LockKeyhole size={28} />
            <h3>Yetkili araştırma sürecine ayrılmış alan</h3>
            <p>
              Kişisel kullanımda ön test veya son test verisi toplanmaz. Gerçek katılımcı ölçümleri
              ayrı etik onay, aydınlatma, onam, izin ve güvenli veri yönetimi süreçleri gerektirir.
            </p>
          </div>
        )}
        <p className="muted">
          Katılım puanların bu alandaki örnek sayılarla birleştirilmez. Uygulama psikolojik veya
          tıbbi tedavinin yerine geçmez.
        </p>
      </Card>
    </>
  )
}
