import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  Fingerprint,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge, Brand, Button, SpiralArt } from '../components/ui'
import { useApp } from '../hooks/useApp'
import { program } from '../data/program'

export default function LandingPage() {
  const { begin } = useApp()
  const navigate = useNavigate()
  function start(mode: 'demo' | 'personal') {
    navigate(begin(mode) ? '/app' : '/basla')
  }
  return (
    <div className="landing">
      <a href="#landing-main" className="skip-link">
        İçeriğe geç
      </a>
      <header className="landing-header">
        <a href="/" aria-label="Search Spiral Breaker">
          <Brand />
        </a>
        <nav aria-label="Karşılama menüsü">
          <a href="#hakkinda">Neden buradayız?</a>
          <a href="#program">4 haftalık yolculuk</a>
          <Button variant="secondary" onClick={() => start('demo')}>
            Demoyu Deneyimle <ArrowRight size={16} />
          </Button>
        </nav>
      </header>
      <main id="landing-main">
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <Badge tone="mint">
              <span className="tiny-dot" /> DAHA BİLİNÇLİ BİR DİJİTAL YAŞAM
            </Badge>
            <h1>
              Araştırdıkça
              <br />
              gerçekten
              <br />
              <span>rahatlıyor musun?</span>
            </h1>
            <p>
              Sağlıkla ilgili arama alışkanlıklarını keşfet, araştırma döngünü fark et ve dijital
              dünyada daha dengeli davranışlar geliştir.
            </p>
            <div className="hero-buttons">
              <Button onClick={() => start('demo')}>
                Demoyu Deneyimle <ArrowRight size={18} />
              </Button>
              <a href="#program" className="button button-ghost">
                Programı Keşfet <ArrowDown size={17} />
              </a>
            </div>
            <div className="hero-privacy">
              <ShieldCheck size={17} />
              <span>Üyelik gerektirmez. Verilerin senin kontrolünde.</span>
            </div>
          </div>
          <div className="landing-art-wrap">
            <SpiralArt />
            <div className="floating-note">
              <span className="icon-bubble">
                <Leaf size={21} />
              </span>
              <div>
                <strong>Bir sekme daha açmadan önce…</strong>
                <span>Kendine küçük bir duraklama alanı aç.</span>
              </div>
            </div>
          </div>
        </section>
        <div className="landing-facts">
          <span>
            <BookOpen size={20} /> Bilimsel kavramlarla psikoeğitim
          </span>
          <span>
            <HeartHandshake size={20} /> Yargılamayan bir yaklaşım
          </span>
          <span>
            <Fingerprint size={20} /> Kişisel bilgi paylaşmadan
          </span>
        </div>
        <section id="hakkinda" className="landing-section about-section">
          <div>
            <span className="eyebrow">DÖNGÜYÜ FARK ETMEKLE BAŞLAR</span>
            <h2>
              Bilgi ararken,
              <br />
              kendini de dinle.
            </h2>
            <p>
              Her sağlık araştırması siberkondri değildir. Bazen aynı soruyu tekrar tekrar aramak
              rahatlama yerine yeni sorular ve daha fazla kaygı getirebilir.
            </p>
            <p>
              Bu alan, üniversite öğrencilerinin arama alışkanlıklarını fark etmesi ve alternatif
              davranışları denemesi için tasarlanmış bir akademik destek prototipidir.
            </p>
          </div>
          <div className="about-cards">
            <article>
              <span className="number-label">01</span>
              <h3>Siberkondri nedir?</h3>
              <p>
                Aşırı veya tekrarlayan çevrimiçi sağlık aramalarına sıkıntı ya da kaygının eşlik
                ettiği bir davranış örüntüsüdür.
              </p>
            </article>
            <article>
              <span className="number-label">02</span>
              <h3>Amacımız ne?</h3>
              <p>
                Tetikleyicileri tanımak, aramanın amacına bakmak ve bilinçli bir sonraki adım için
                alan açmak.
              </p>
            </article>
            <article>
              <span className="number-label">03</span>
              <h3>Kimler için?</h3>
              <p>
                Applied Cyberpsychology dersi kapsamında, sağlıkla ilgili arama alışkanlıklarını
                keşfetmek isteyen üniversite öğrencileri için.
              </p>
            </article>
          </div>
        </section>
        <section id="program" className="landing-section program-intro">
          <div className="section-heading">
            <div>
              <span className="eyebrow">KÜÇÜK ADIMLAR, YENİ BECERİLER</span>
              <h2>Dört hafta. Kendine açılan bir alan.</h2>
            </div>
            <Badge tone="mint">4 × 60 dakika atölye + dijital pratik</Badge>
          </div>
          <div className="landing-weeks">
            {program.map((w) => (
              <article key={w.week}>
                <span className="week-number">0{w.week}</span>
                <span className="eyebrow">{w.week}. HAFTA</span>
                <h3>{w.title}</h3>
                <p>{w.aim}</p>
                <span className="week-card-bottom">
                  {w.short}
                  <ArrowRight size={16} />
                </span>
              </article>
            ))}
          </div>
        </section>
        <section className="landing-section approach-section">
          <div className="approach-icon">
            <Sparkles size={34} strokeWidth={1.3} />
          </div>
          <div>
            <span className="eyebrow">PROGRAMIN PSİKOLOJİK YAKLAŞIMI</span>
            <h2>Sonuca değil, beceriyi denemeye alan aç.</h2>
            <p>
              Psikoeğitim, öz izleme, bilişsel yük farkındalığı ve davranışsal beceri pratiğini bir
              araya getirir. Puanlar yalnızca katılımı görünür kılar; klinik iyileşme ölçümü
              değildir. Programın etkinliği bu prototiple kanıtlanmış değildir.
            </p>
            <div className="approach-checks">
              <span>
                <Check size={16} /> Liderlik tablosu yok
              </span>
              <span>
                <Check size={16} /> Eksi puan yok
              </span>
              <span>
                <Check size={16} /> Kendi hızında
              </span>
            </div>
          </div>
        </section>
        <section className="landing-section privacy-section">
          <ShieldCheck size={28} />
          <h2>Gizliliğin, bu alanın temeli.</h2>
          <p>
            Arama geçmişin, sağlıkla ilgili kelimelerin ve ziyaret ettiğin siteler izlenmez. Ad,
            iletişim bilgisi veya hastalık bilgisi istenmez. Kayıtların harici bir servise
            gönderilmez; analitik ve izleme aracı kullanılmaz.
          </p>
          <div className="mode-cards">
            <article>
              <Badge tone="mint">SUNUM VE KEŞİF İÇİN</Badge>
              <h3>Önce demoyu keşfet</h3>
              <p>
                Dört haftayı kurgu kayıtlarla gez. Tüm grafikler açıkça simülasyon olarak
                işaretlenir.
              </p>
              <Button onClick={() => start('demo')}>
                Demoyu Deneyimle <ArrowRight size={17} />
              </Button>
            </article>
            <article>
              <Badge>İSTEĞE BAĞLI</Badge>
              <h3>Kendine bir alan aç</h3>
              <p>
                Boş kayıtlarla başla. Verilerini yalnızca oturumda veya bu tarayıcıda saklamayı sen
                seç.
              </p>
              <Button variant="secondary" onClick={() => start('personal')}>
                Kişisel kullanıma başla <ArrowRight size={17} />
              </Button>
            </article>
          </div>
          <p className="ethical-note">
            Akademik müdahale prototipidir; psikolojik veya tıbbi tedavinin yerine geçmez. Tıbbi
            yardıma ihtiyacın varsa uygulama seni bekletmez ve yardım almanı ertelemeni önermez.
          </p>
        </section>
      </main>
      <footer className="landing-footer">
        <Brand />
        <span>Fark et. Durakla. Değerlendir. Karar ver.</span>
        <span>Applied Cyberpsychology · Akademik prototip</span>
      </footer>
    </div>
  )
}
