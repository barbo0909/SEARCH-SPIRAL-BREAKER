import type { WeekContent } from '../types'

export const program: WeekContent[] = [
  {
    week: 1,
    title: 'Döngünü Tanı',
    short: 'Farkındalıkla başla',
    aim: 'Siberkondri döngüsünü ve araştırma tetikleyicilerini fark et.',
    goal: 'Bu hafta bir arama tetikleyicini fark et ve günlük kaydıyla gözlemle.',
    topics: [
      {
        title: 'Siberkondri nedir?',
        body: 'Sağlıkla ilgili çevrimiçi aramaların aşırı veya tekrarlayıcı hâle gelmesi ve bunlara sıkıntı ya da kaygının eşlik etmesi olarak ele alınır. Burada kendine bir etiket koyman gerekmiyor; yalnızca arama alışkanlıklarını gözlemleyebilirsin.',
      },
      {
        title: 'Sağlık kaygısı ve araştırma',
        body: 'Sağlık konusunda endişe duymak anlaşılabilir. Bazen bir yanıt aramak kısa süreli rahatlatır, ardından yeni bir soruya yol açar. Bilgi ihtiyacı ile güvence ihtiyacı arasındaki farkı gözlemlemek yararlı bir başlangıçtır.',
      },
      {
        title: 'Tetikleyicileri tanı',
        body: 'Bir duyum, çevrimiçi içerik veya belirsizlik arama isteğini başlatabilir. Tetikleyici → düşünce → davranış → sonuç sırasını, hastalık veya belirti adı kaydetmeden inceleyebilirsin.',
      },
      {
        title: 'Günlük öz izleme',
        body: 'Süreyi ve arama tekrarlarını hatırladığın kadarıyla elle kaydet. Kayıt tutmadığın günler başarısızlık değildir. Uygulama arama geçmişini okumaz ve eksik günleri sıfır kabul etmez.',
      },
    ],
    workshop: [
      { minutes: 10, title: 'Tanışma ve programın sınırları' },
      { minutes: 15, title: 'Arama döngüsünü birlikte inceleme' },
      { minutes: 20, title: 'Kurgu senaryoda tetikleyiciyi tanıma' },
      { minutes: 15, title: 'Öz izleme pratiği ve değerlendirme' },
    ],
    taskTitle: 'Bir arama döngüsünü keşfet',
    scenario:
      'Kurgu senaryo: Deniz bir paylaşım görüyor. “Bir kez daha kontrol etsem rahatlarım” diye düşünüyor. Aynı konuyu birkaç farklı sayfada arıyor. Kısa süre rahatlıyor, ardından yeniden kontrol etmek istiyor.',
    questions: [
      {
        label: 'Tetikleyici hangisi?',
        options: ['Bir paylaşım görmek', 'Aynı konuyu aramak', 'Kısa süre rahatlamak'],
        explanation: 'Bu senaryoda döngüyü başlatan, paylaşımı görmek.',
      },
      {
        label: 'Düşünce hangisi?',
        options: [
          'Bir kez daha kontrol etsem rahatlarım',
          'Birkaç sayfada arama yapmak',
          'Yeniden kontrol etme isteği',
        ],
        explanation: '“Kontrol edersem rahatlarım” beklentisi bir düşünce.',
      },
      {
        label: 'Davranış hangisi?',
        options: [
          'Aynı konuyu birkaç sayfada aramak',
          'Bir paylaşım görmek',
          'Rahatlayacağını düşünmek',
        ],
        explanation: 'Tekrarlayan arama, gözlenebilir davranış.',
      },
      {
        label: 'Sonuç hangisi?',
        options: [
          'Kısa rahatlama ve yeniden kontrol isteği',
          'Paylaşımı görmek',
          'Başka bir aktiviteye başlamak',
        ],
        explanation: 'Kısa rahatlama, kalıcı bir yanıt sağlamayabilir.',
      },
    ],
  },
  {
    week: 2,
    title: 'Bilgi Labirentinden Çık',
    short: 'Bilgiyi süz, yükünü azalt',
    aim: 'Dijital bilgi yükünü ve kaynak güvenilirliğini değerlendir.',
    goal: 'Bir kaynağı yazar, tarih ve dayanak bilgisi açısından değerlendir.',
    topics: [
      {
        title: 'Bilişsel Yük Kuramı',
        body: 'Cognitive Load Theory, öğrenirken sınırlı işlemleme kapasitesini dikkate alır. Çok sayıda sekme ve çelişen içerik bilgiyi değerlendirmeyi zorlaştırabilir. Bu kuram, tek başına siberkondri için bir tedavi kanıtı değildir.',
      },
      {
        title: 'Bilgi fazlalığı ve çelişkiler',
        body: 'Daha fazla sonuç, her zaman daha net bir yanıt getirmez. Önce hangi soruya yanıt aradığını belirlemek ve aynı soruyu tekrarladığını fark etmek bilgi yükünü düzenlemeye yardımcı olabilir.',
      },
      {
        title: 'Kaynak güvenilirliği',
        body: 'Yazarın uzmanlığı, kurumun şeffaflığı, güncelleme tarihi, kaynakça ve çıkar çatışması bilgisine bak. Tek bir işaret doğruluğu garanti etmez. Popülerlik veya kesinlik vaat eden dil güvenilirlik ölçütü değildir.',
      },
      {
        title: 'Dijital sağlık okuryazarlığı',
        body: 'Bilgiyi bulmak kadar anlamak ve eleştirel değerlendirmek de önemlidir. Genel bir çevrimiçi açıklama kişisel değerlendirme yerine geçmez; gerektiğinde sağlık profesyoneline danışabilirsin.',
      },
    ],
    workshop: [
      { minutes: 10, title: 'Önceki haftaya kısa bakış' },
      { minutes: 15, title: 'Bilgi yükü ve çelişkiler' },
      { minutes: 20, title: 'Kurgu kaynakları değerlendirme' },
      { minutes: 15, title: 'Kaynak kontrol listesi pratiği' },
    ],
    taskTitle: 'Kaynak dedektifi',
    scenario:
      'Tamamı kurgusal olan üç kaynağı incele. Hiçbir örnek gerçek bir hastalık ya da tıbbi öneri içermiyor. Her birinin şeffaflığını değerlendir.',
    questions: [
      {
        label:
          'Kaynak A: Kurumsal bilgi notu. Yazarın uzmanlığı, güncelleme tarihi ve kaynakça açık.',
        options: [
          'Değerlendirmeye daha elverişli',
          'Daha fazla bilgi gerekli',
          'Şeffaflık işaretleri yetersiz',
        ],
        explanation:
          'Yazar, tarih ve dayanakların görünmesi incelemeyi kolaylaştırır; içeriğin doğruluğunu tek başına kanıtlamaz.',
      },
      {
        label: 'Kaynak B: Anonim paylaşım. “Kesin yanıt” vaat ediyor; tarih ve kaynakça yok.',
        options: [
          'Şeffaflık işaretleri yetersiz',
          'Daha fazla bilgi gerekli',
          'Değerlendirmeye daha elverişli',
        ],
        explanation:
          'Anonimlik, dayanak eksikliği ve kesinlik vaadi eleştirel değerlendirme gerektirir.',
      },
      {
        label: 'Kaynak C: Bir kişinin deneyimi. Deneyim olduğu açık, bilimsel dayanak sunulmuyor.',
        options: [
          'Genelleme için yeterli dayanak yok',
          'Herkes için geçerli kabul edebilirim',
          'Tek başına uzman görüşü sayılır',
        ],
        explanation:
          'Kişisel deneyimler başkalarının durumu hakkında genelleme yapmak için yeterli değildir.',
      },
    ],
  },
  {
    week: 3,
    title: 'Döngüyü Kır',
    short: 'Durakla, yeni bir yol seç',
    aim: 'Tekrarlayan araştırmayı sürdüren süreçleri tanı ve alternatif davranışlar dene.',
    goal: 'Fark Et → Durakla → Değerlendir → Karar Ver adımlarını dene.',
    topics: [
      {
        title: 'Güvence arama ve kısa rahatlama',
        body: 'Kesinlik elde etmek için aynı bilgiyi tekrar kontrol etmek kısa süreli rahatlatabilir. Rahatlama geçince kontrol isteği geri dönebilir. Bunu fark etmek, kendini eleştirmen için değil seçeneklerini görmen içindir.',
      },
      {
        title: 'Olumsuz pekiştirme',
        body: 'Bir davranışın ardından rahatsız edici bir his kısa süreli azalırsa davranışın tekrarlanma olasılığı artabilir. “Olumsuz” sözcüğü cezayı değil, rahatsız edici bir durumun azalmasını anlatır.',
      },
      {
        title: 'Belirsizliğe alan açmak',
        body: 'Çevrimiçi aramalar her zaman tam kesinlik vermez. Belirsizliği hemen gidermeye çalıştığın anları gözlemleyebilirsin. Bu, tıbbi ihtiyaçları görmezden gelmek veya gerekli yardımı ertelemek anlamına gelmez.',
      },
      {
        title: 'Dört adım ve alternatifler',
        body: 'Tetikleyiciyi fark et, istersen kısa bir an durakla, aramanın amacını değerlendir ve bir sonraki adımını seç. Kısa yürüyüş, gündelik bir işe dönme, güvendiğin biriyle konuşma veya gerektiğinde profesyonel yardım seçeneklerin arasında olabilir.',
      },
    ],
    workshop: [
      { minutes: 10, title: 'Güvence arama döngüsüne bakış' },
      { minutes: 15, title: 'Pekiştirme ve belirsizlik' },
      { minutes: 20, title: 'Dört adımlı beceri pratiği' },
      { minutes: 15, title: 'Alternatif davranışları keşfetme' },
    ],
    taskTitle: 'Bir sonraki adımını seç',
    scenario:
      'Kurgu senaryo: Ece aynı konuyu daha önce araştırdığını fark ediyor. Şu anda yeni bir bilgi sorusu olmadığını düşünüyor; yeniden kontrol etme isteği hissediyor. Acil bir yardım ihtiyacı tarif edilmiyor.',
    questions: [
      {
        label: 'Ece hangi seçeneği deneyebilir?',
        options: [
          'Kısa bir duraklamadan sonra gündelik bir aktiviteye dönmek',
          'İhtiyacını netleştirip güvenilir bir kaynağı değerlendirmek',
          'Gerekli görürse bir sağlık profesyoneline danışmak',
          'Henüz karar vermediğini fark etmek',
        ],
        explanation:
          'İhtiyaca göre bu seçeneklerin her biri anlamlı olabilir. Amaç tek bir doğruya zorlamak değil, otomatik tekrarı fark ederek bilinçli bir seçim yapmak.',
      },
    ],
  },
  {
    week: 4,
    title: 'Kontrolü Yeniden Kazan',
    short: 'Kendi dengeni oluştur',
    aim: 'Öğrendiğin becerileri sürdürülebilir bir kişisel plana dönüştür.',
    goal: 'Sana uygun, esnek bir araştırma planı oluştur.',
    topics: [
      {
        title: 'Sağlıklı araştırma alışkanlıkları',
        body: 'Aramaya başlamadan önce bilgi sorunu belirle. Kaynağın niteliğini değerlendir. Aynı soruyu tekrar kontrol ettiğini fark ettiğinde amacına yeniden bak. Gerektiğinde bir sağlık profesyoneline ulaşmak bu planın parçasıdır.',
      },
      {
        title: 'Tetikleyicilerine yeniden bak',
        body: 'Kendi kayıtlarında hangi durumların arama isteğiyle ilişkili olduğunu gözlemle. Eksik günlerden sonuç çıkarma. Araştırma süresinin her hafta azalması beklenmez ve bu bir başarı koşulu değildir.',
      },
      {
        title: 'Gelecek için esnek plan',
        body: 'Bir tetikleyici, hatırlayacağın bir beceri ve deneyebileceğin bir alternatif seç. Planı gerektiğinde değiştirebilirsin. Zorlanmak öğrendiklerini silmez; yeniden denemek için bir fırsat olabilir.',
      },
      {
        title: 'Program sonu değerlendirmesi',
        body: 'Katılım kayıtlarına bak ve neleri denediğini düşün. Puanlar klinik iyileşmeyi ölçmez. Uygulamanın yararlılığına ilişkin bir araştırma sonucu sunulmaz; örnek grafikler yalnızca simülasyondur.',
      },
    ],
    workshop: [
      { minutes: 10, title: 'Öğrenilen becerileri hatırlama' },
      { minutes: 15, title: 'Kayıtlar ve kişisel tetikleyiciler' },
      { minutes: 20, title: 'Sürdürülebilir davranış planı' },
      { minutes: 15, title: 'Program sonu geri bildirimi' },
    ],
    taskTitle: 'Kendi denge planını oluştur',
    scenario:
      'Hastalık veya belirti ayrıntısı paylaşmadan, kendine uygun bir plan seç. Bu esnek bir hatırlatıcı; tıbbi yardım için bekleme kuralı değildir.',
    questions: [
      {
        label: 'Arama isteğimi fark ettiğim bir durum',
        options: [
          'Aynı konuyu tekrar kontrol etmek istemek',
          'Çevrimiçi bir içerikle karşılaşmak',
          'Belirsizlikten rahatsız olmak',
          'Henüz bir tetikleyici belirlemedim',
        ],
      },
      {
        label: 'Kendime hatırlatacağım beceri',
        options: [
          'Aramanın amacını kendime sormak',
          'İsteğe bağlı kısa bir duraklama yapmak',
          'Kaynağın yazarını ve dayanaklarını incelemek',
          'Gerekli olduğunda profesyonel destek istemek',
        ],
      },
      {
        label: 'Deneyebileceğim alternatif',
        options: [
          'Kısa bir yürüyüş yapmak',
          'Gündelik bir aktiviteye dönmek',
          'Güvendiğim biriyle konuşmak',
          'Bir sağlık profesyoneline danışmak',
          'Şimdilik gözlemlemeye devam etmek',
        ],
      },
    ],
  },
]
export const reflectionQuestions = [
  'Bu hafta araştırma dürtümü daha kolay fark ettim.',
  'Araştırmaya başlamadan önce durup düşünmeyi denedim.',
  'Çevrimiçi bilgilerin güvenilirliğini değerlendirdim.',
  'Tekrarlayıcı araştırmaların günlük yaşantımı nasıl etkilediğini fark ettim.',
]
export const reflectionLabels = [
  'Bu hafta zorlandım',
  'Nadiren',
  'Bazen',
  'Çoğu zaman',
  'Düzenli olarak',
]
