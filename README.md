# Search Spiral Breaker

Sağlıkla ilgili aşırı ve tekrarlayan çevrimiçi arama alışkanlıklarını fark etmeyi destekleyen, Türkçe bir **Applied Cyberpsychology akademik müdahale prototipi**. Dört haftalık, haftada 60 dakikalık atölyelerle bağlantılı dijital psikoeğitim ve beceri pratiği sunar.

Tanı, hastalık olasılığı, psikoterapi, tıbbi danışmanlık veya kanıtlanmış bir tedavi sunmaz. Gerekli sağlık hizmetine ulaşmak için hiçbir egzersiz veya zamanlayıcı beklenmek zorunda değildir.

## Özellikler

- Türkçe karşılama ve beş adımlı tanıtım.
- Ayrı demo ve kişisel kullanım alanları; zorunlu üyelik yok.
- Fark Et → Durakla → Değerlendir → Karar Ver egzersizi; isteğe bağlı, atlanabilir 60 saniyelik zamanlayıcı.
- Elle girilen günlük kayıtlarını ekleme, düzenleme ve silme; kaygı yanıtları isteğe bağlı.
- Dört haftanın her biri için psikoeğitim, 60 dakikalık atölye özeti, interaktif mini görev ve öz değerlendirme.
- Tekrar puanlamaya karşı korunan katılım puanları ve ayrı kazanım kayıtları.
- Recharts grafikleri, erişilebilir veri tabloları, boş durumlar ve ilk/son hafta karşılaştırması.
- Ön test ve son test için ayrı, etik sınırları açıklayan ekranlar.
- Konu filtreli ve aranabilir bilgi merkezi; yayıncı/PubMed kayıtlarıyla doğrulanan kaynaklar.
- Masaüstünde sol menü, mobilde dört ana bağlantılı alt menü ve diğer sayfalara erişim menüsü.
- Tamamen yerel font ve görseller. Backend, veri tabanı, yapay zekâ, ücretli API, analitik ve izleme aracı yok.

## Teknolojiler ve kurulum

React, TypeScript, Vite, Tailwind CSS 4, React Router, Lucide React, Recharts, LocalStorage/SessionStorage, Vitest, Testing Library ve Playwright.

Node.js **22.12 veya üstü** ve npm gerekir. Node.js 24 ile geliştirilip kontrol edilmiştir.

```bash
npm ci
npm run dev
```

Tarayıcıda `http://127.0.0.1:5173` adresini aç. Bağımlılık sürümleri `package-lock.json` içinde sabitlenmiştir. `.tools/` yalnızca geliştirme ortamı hazırlığı için kullanılan, Git’e dahil edilmeyen yerel araç klasörüdür; uygulamanın bir parçası değildir.

Bu çalışma bilgisayarında Node.js PATH üzerinde bulunmadığından, kurulu Codex Node çalışma zamanını da tanıyabilen bir `Baslat.ps1` yardımcısı vardır. Bağımlılıklar hazırken PowerShell’de `./Baslat.ps1` komutu doğrudan geliştirme sunucusunu açar. Genel sistem ayarlarını değiştirmez.

## Test ve üretim derlemesi

```bash
npm test
npm run build
npm run preview
```

`npm test`; puan limitlerini, tekrar puanlama engelini, veri ayrımını, veri doğrulamasını, sıfır ve eksik ölçümleri, takvim sınırlarını ve günlük formunun ekleme/düzenleme/silme akışını kontrol eder. `npm run build`, TypeScript kontrolünden sonra `dist/` üretir.

Masaüstü ve mobil tarayıcı akışları:

```bash
npm run test:e2e
```

Varsayılan Playwright ayarı bilgisayardaki Google Chrome’u kullanır; geliştirme sunucusunu otomatik başlatır. Chrome yoksa `npx playwright install chromium` çalıştırıp `playwright.config.ts` içindeki `channel: 'chrome'` ayarını kaldır. Uçtan uca testler; tanıtımı, tüm ana ekranları, hafta kilitlerini, zamanlayıcıyı atlamayı, puan kotasını, yenileme sonrası kalıcılığı, günlük CRUD işlemlerini, mod ayrımını, veri silmeyi, menüleri ve yatay taşmaları kapsar. Görsel kontrol çıktıları Git’e alınmayan `artifacts/` klasöründedir.

## Demo sunumu

1. Karşılama sayfasında **Demoyu Deneyimle** seçeneğine tıkla; ilk kullanımda kısa tanıtımı tamamla.
2. Dördüncü haftada, 19 günlük kurgu kayıt ve 65 katılım puanıyla örnek panel açılır. Tüm örnek veri ekranları simülasyon olarak etiketlenir. Kurgusal eğilimler uygulamanın etkinliğine ilişkin sonuç değildir.
3. Dört haftanın tamamını gez, görevleri dene ve **İlerlemem** ekranındaki altı grafiği ve veri tablolarını incele.
4. **Ayarlar → Katılımı sıfırla**; puanları, egzersizleri, görevleri ve haftalık öz değerlendirmeleri sıfırlar; örnek günlük kayıtlarını korur. Egzersiz ekranındaki **Simülasyonda pratik haftası** seçimiyle dört haftanın puanlamasını ayrı ayrı deneyebilirsin.
5. **Ayarlar → Demo verilerini sıfırla**; başlangıçtaki kurgu örneği tek işlemle geri getirir. Demo değişiklikleri silinir; kişisel alan etkilenmez.

Normal kullanımda haftalar program başlangıç tarihinden itibaren yedişer günlük aralıklarla açılır. Geçmiş haftalara geri dönülebilir; gelecekteki haftalara doğrudan URL ile de erişilemez. 28 gün sonunda geçmiş içerikler ve kayıtlar erişilebilir kalır; günlük girişi programın 28 günüyle sınırlıdır. Egzersiz tamamlanınca katılım puanı, etkin program haftasına yazılır. Haftalık kota program haftası içindir; takvim haftası veya yedi gün kayan pencere değildir.

## Puan kuralları

| Katılım          | Puan |               Haftalık sınır |
| ---------------- | ---: | ---------------------------: |
| Beceri pratiği   |   +5 |       İki pratik, toplam +10 |
| Mini görev       |   +5 |                      Bir kez |
| Öz değerlendirme |   +5 |                      Bir kez |
| **Toplam**       |      | **20 / hafta, 80 / program** |

Kota dolduktan sonra egzersizler kaydedilmeye devam eder, ek puan verilmez. Görev ve öz değerlendirme yanıtlarını güncellemek tekrar puan kazandırmaz. Kazanımlar ayrı `Reward` kayıtlarıdır; hafta, tür ve kaynak kimliğiyle tutulur. Düşük öz değerlendirme yanıtları da tam katılım puanı alır. Kaygı, arama süresi, tıbbi yardım kararı veya araştırma yapma kararı puanlamayı etkilemez. Eksi puan, seri kaybı, yarış ve liderlik tablosu bulunmaz.

## Veri saklama ve gizlilik

| Alan               | Anahtar           | Depo                                         |
| ------------------ | ----------------- | -------------------------------------------- |
| Demo               | `ssb:v1:demo`     | LocalStorage                                 |
| Kişisel            | `ssb:v1:personal` | Seçime göre LocalStorage veya SessionStorage |
| Açık kullanım modu | `ssb:active-mode` | SessionStorage                               |

Kişisel kullanımda varsayılan tercih **yalnızca bu oturum**dur. İsteğe bağlı **bu tarayıcıda sakla** tercihi tanıtımda açıklanır. Oturum seçeneği sekme kapanınca silinir; tarayıcıların oturum geri yükleme davranışları farklılık gösterebilir. Tarayıcıda saklanan kayıtlar cihazlar arasında taşınmaz, sunucuya gönderilmez ve uygulama tarafından şifrelenmez. Paylaşılan cihazlarda oturum seçeneği tercih edilebilir. **Çıkış yap**, kullanım alanını kapatır; tüm kayıtları silmez. **Tüm yerel verilerimi sil**, yalnızca bu uygulamanın her iki depodaki anahtarlarını kaldırır; diğer sitelere ait verileri silmez.

Depolama engellendiğinde veya kapasite aşıldığında kullanıcıya açıklama gösterilir; uygulama bellekte çalışmaya devam eder. Uyumsuz veya bozuk kayıtların üzerine sessizce yazılmaz. Sürüm ve mod kontrolü yapılır. İlk sürüm, tek sekmede kullanıma yöneliktir; eş zamanlı sekmelerde düzenleme birleştirme mekanizması yoktur. Tarayıcı verilerinin temizlenmesi veya gizli pencerenin kapanması kayıtları silebilir; bulut yedekleme bulunmaz.

Ad, soyad, telefon, sağlık geçmişi, hastalık veya belirti adı sorulmaz. Arama kelimeleri, ziyaret edilen URL’ler veya gezinme süreleri otomatik izlenmez. Uygulama kayıtlarına ilişkin dış ağ isteği yoktur. Barındırma sağlayıcısı normal web sunucusu erişim günlükleri tutabilir; bu, uygulamanın kayıtlarını bir araştırma sunucusuna aktardığı anlamına gelmez. Akademik referans bağlantıları kullanıcı tıklayınca dış sitede açılır.

## Grafik hesapları

- Günlük süre ortalaması yalnızca kaydedilen günlerden hesaplanır. Kayıt olmayan gün ≠ sıfır dakika.
- Tekrar sayısı yalnızca kayıtlı günlerin haftalık toplamıdır; kayıt olmayan haftalarda boş gösterilir. Farklı kayıt sayıları karşılaştırmayı etkileyebilir.
- Kaygı öncesi ve sonrası ortalamaları ayrı hesaplanır; isteğe bağlı boş yanıtlar ortalamaya katılmaz.
- Egzersiz, görev ve puan grafikleri uygulama içi etkinlik kayıtlarını gösterir.
- İlk ve dördüncü haftanın ortalama süre değişimi için her iki haftada en az üçer günlük kayıt gerekir. Bu eşik bir klinik veya istatistiksel yeterlilik ölçütü değil, arayüzün eksik veri korumasıdır.
- Değişim: `((başlangıç − son) / başlangıç) × 100`. Başlangıç sıfırsa veya veri eksikse **Hesaplanamıyor** gösterilir. Artışlar da kaydedilir; cezalandırılmaz.

## Bilimsel ve etik sınırlar

Bu bir ders prototipidir; klinik etkinlik, tedavi veya tanı iddiası yoktur. Gerçek araştırma yürütülmüş gibi istatistik, sonuç veya başarı oranı gösterilmez. Haftalık geri bildirim formu araştırma ekibince tasarlanan öz değerlendirmedir; doğrulanmış psikometrik ölçek değildir. Likert tipi yanıtlar 1–5’tir; formdan klinik puan hesaplanmaz.

CSS-12-TR kullanımı yalnızca araştırma planı olarak açıklanır. Ölçeğin maddeleri kopyalanmamış, Türkçe uyarlama maddeleri uydurulmamış ve kullanım izni varmış gibi davranılmamıştır. Yetkili araştırma süreci dışında gerçek ön/son test veya ölçek puanı hesaplama yoktur. Demodaki 42 ve 30 sayıları tamamen kurgudur; CSS-12-TR’den hesaplanmamıştır, klinik eşik veya yorumları yoktur ve katılım puanlarından ayrıdır.

**Gerçek araştırma katılımcılarından veri toplanması; ayrı etik kurul onayı, uygun aydınlatma, bilgilendirilmiş onam, ölçek kullanım/uyarlama izinlerinin kontrolü ve güvenli veri yönetimi süreçleri gerektirir.** Bu tarayıcı prototipi bu süreçlerin yerini tutmaz ve araştırma verisi toplama altyapısı olarak sunulmaz. İçerikler gerçek uygulama veya araştırma öncesinde yetkili psikoloji ve sağlık uzmanlarınca değerlendirilmelidir.

Bilgi merkezi kaynakları [src/data/knowledge.ts](src/data/knowledge.ts) içindedir. DOI ve bibliyografik eşleşmeleri PubMed/yayıncı kayıtlarıyla kontrol edilmiştir. Başlıca kaynaklar: [McElroy & Shevlin (2014)](https://pubmed.ncbi.nlm.nih.gov/24508033/), [McMullan ve ark. (2019)](https://pubmed.ncbi.nlm.nih.gov/30419526/), [Sweller (1988)](https://www.sciencedirect.com/science/article/pii/0364021388900237), [Norman & Skinner (2006)](https://www.jmir.org/2006/4/e27/), [Norr ve ark. (2015)](https://pubmed.ncbi.nlm.nih.gov/25486275/) ve [OpenStax, Edimsel Koşullanma](https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning). Bu kaynaklar prototipin etkinliğini sınayan çalışmalar değildir.

## Dosya yapısı

```text
src/
  components/           Ortak kart, buton, modal ve grafik dışı görseller
  pages/                Karşılama, bilgi merkezi, ayarlar, bulunamadı
  layouts/              Masaüstü ve mobil uygulama kabuğu
  features/
    onboarding/         Beş adımlı başlangıç
    dashboard/          Ana panel
    intervention/       Dört adımlı pratik ve saf tamamlama fonksiyonları
    daily-log/          Günlük CRUD ve doğrulama
    weekly-program/     Haftalar, mini görev ve öz değerlendirme
    rewards/            Saf puanlama kuralları
    assessments/        Ön test / son test sınırları ve simülasyonu
    analytics/          Saf hesaplamalar ve Recharts grafikleri
  hooks/                Kullanım alanı ve oturum durumu
  lib/                  Tarih, depolama ve veri doğrulama
  data/                 Program, demo ve kaynak içerikleri
  types/                TypeScript modelleri
  tests/                Birim ve arayüz testleri
e2e/                    Masaüstü ve mobil tarayıcı testleri
```

## Cloudflare Workers ile GitHub'dan yayınlama

Cloudflare'da **Set up your application** ekranında **Deploy command** ve **Preview command** alanları görünüyorsa Workers üzerinden Git bağlantılı yayın kuruyorsun. Bu kurulum da desteklenir; uygulama yalnızca statik dosyalarını sunar, sunucu kodu veya veritabanı eklenmez.

Repo kökündeki `wrangler.jsonc`, derlemenin ürettiği `dist/` klasörünü yayınlar ve `single-page-application` ayarıyla React Router iç yollarının yenilenmesini destekler. `public/_headers` dosyasındaki güvenlik başlıkları da statik dosyalarla birlikte kullanılır.

GitHub'daki bağlı üretim dalında `wrangler.jsonc`, `.node-version` ve `public/_headers` dosyalarının bulunduğundan emin ol. Bilgisayardaki değişikliklerin Cloudflare tarafından görülmesi için GitHub'a gönderilmiş olması gerekir.

| Cloudflare form alanı          | Değer                                                           |
| ------------------------------ | --------------------------------------------------------------- |
| Project name                   | `search-spiral-breaker`                                         |
| Build command                  | `npm run build`                                                 |
| Deploy command                 | `npx wrangler deploy`                                           |
| Preview command                | `npx wrangler preview`                                          |
| Path                           | `/` — repo kökü                                                 |
| API token                      | `Create new token` — Cloudflare'ın otomatik oluşturduğu seçenek |
| API token name                 | Örneğin `search-spiral-breaker-builds`                          |
| Variable name / Variable value | Boş; uygulama için ortam değişkeni gerekmez                     |

Dosyalar GitHub'a gönderildikten sonra **Deploy** ile yayınlamayı başlatabilirsin. Başarılı yayın sonrasında Cloudflare'ın gösterdiği `workers.dev` adresini kullan. Cloudflare token oluşturmayı kendisi yönetir; bu token'ı uygulama koduna veya repoya yazma.

Workers kullanırken ZIP paketini yüklemek gerekmez; Cloudflare repoyu derleyip `dist/` çıktısını yayınlar. Aşağıdaki Pages seçenekleri alternatif kurulumlardır.

## Cloudflare Pages ile yayınlama

Uygulama Cloudflare Pages üzerinde statik dosyalar olarak yayınlanır. Backend veya Pages Functions gerekmez. Üretim derlemesi `dist/` klasörüdür.

### Doğrudan ZIP yükleme — GitHub gerektirmez

Bu çalışma için hazırlanmış paket: `artifacts/search-spiral-breaker-cloudflare.zip`.

1. Cloudflare hesabında **Workers & Pages** bölümünü açıp **Pages** için bir **Direct Upload** projesi oluştur.
2. Proje adını belirle ve hazır ZIP dosyasını yükle. ZIP'in kökünde `index.html`, `_headers`, `favicon.svg` ve `assets/` bulunur.
3. Yayınlamayı tamamla. Cloudflare'ın verdiği `*.pages.dev` adresini aç ve QR kodunda bu adresi kullan. İstersen projenin alan adı ayarlarından kendi alan adını da bağlayabilirsin.
4. Kod değişikliklerinden sonra yeniden `npm run build` çalıştırıp güncel `dist/` klasörünü veya içeriğinin ZIP'ini aynı projeye yeni dağıtım olarak yükle.

Yeni ZIP'i PowerShell ile üretmek için, başarılı bir `npm run build` sonrasında:

```powershell
New-Item -ItemType Directory -Path artifacts -Force | Out-Null
Compress-Archive -Path dist/* -DestinationPath artifacts/search-spiral-breaker-cloudflare.zip -Force
```

Kaynak kod klasörünü, `node_modules/` klasörünü veya `.tools/` klasörünü yükleme; yalnızca derlenmiş `dist/` içeriği yayınlanır. Uygulama kayıtları tarayıcı depolamasındadır ve bu pakete dahil değildir.

Doğrudan yükleme ve Git bağlantısı farklı proje kurulumlarıdır. Sonradan Git üzerinden otomatik dağıtım istiyorsan, bunun için ayrı bir Git bağlantılı Pages projesi oluşturabilirsin.

Resmî yönerge: [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/).

### GitHub üzerinden otomatik yayınlama

Kendi boş GitHub reponu oluşturduktan sonra:

```bash
git init
git add .
git commit -m "Search Spiral Breaker akademik prototipi"
git branch -M main
git remote add origin https://github.com/KULLANICI/REPO.git
git push -u origin main
```

Cloudflare hesabında **Workers & Pages → Pages** altında Git deposundan proje oluştur ve GitHub reponu bağla:

| Ayar                        | Değer                                 |
| --------------------------- | ------------------------------------- |
| Framework preset            | React (Vite); listede yoksa özel ayar |
| Production branch           | `main`                                |
| Build command               | `npm run build`                       |
| Build output directory      | `dist`                                |
| Root directory              | Repo kökü                             |
| Node.js                     | `.node-version` dosyasında 24         |
| Uygulama ortam değişkenleri | Gerekmiyor                            |

Cloudflare bağımlılıkları kurup projeyi derler. Bağlanan üretim dalına gönderilen değişiklikler yeni dağıtımları tetikler. [Cloudflare derleme ayarları](https://developers.cloudflare.com/pages/configuration/build-configuration/).

### Yönlendirme ve güvenlik başlıkları

Cloudflare Pages, statik dosya bulunmayan yollar için kökteki `index.html` dosyasını sunarak React Router yönlendirmelerini destekler. Böylece `/app/program/4` gibi iç yolları yenilemek uygulamayı açar. Bu proje kök `404.html` üretmez; böyle bir dosya eklemek Pages'in varsayılan SPA davranışını kapatır. Ayrı bir `_redirects` dosyası gerekmez. [Cloudflare Pages SPA davranışı](https://developers.cloudflare.com/pages/configuration/serving-pages/).

`public/_headers` dosyası derlemede `dist/_headers` olarak kopyalanır. Cloudflare bunu güvenlik başlıkları olarak uygular. Dış kaynaklara otomatik istekleri sınırlandıran Content Security Policy, çerçeveleme engeli, MIME koruması ve gizlilik başlıkları bu dosyada tanımlıdır. [Cloudflare özel başlıklar](https://developers.cloudflare.com/pages/configuration/headers/).

Bu çalışma yerelde geliştirilip paketlenmiştir; Cloudflare hesabında henüz canlı yayın oluşturulmamıştır. Canlı doğrulamada ana sayfayı, demo akışını, bir iç sayfayı yenilemeyi ve tarayıcı ağ panelinde güvenlik başlıklarını kontrol et. Başka bir statik barındırma sağlayıcısında uygun SPA fallback ayarı yapılmalıdır.
