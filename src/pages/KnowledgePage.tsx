import { useState } from 'react'
import { ArrowUpRight, BookOpen, ChevronDown, Search } from 'lucide-react'
import { Badge, Card, Note, PageHeading } from '../components/ui'
import { knowledge, references } from '../data/knowledge'

export default function KnowledgePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Tümü')
  const filtered = knowledge.filter(
    (k) =>
      (category === 'Tümü' || k.tag === category) &&
      `${k.title} ${k.body}`.toLocaleLowerCase('tr-TR').includes(query.toLocaleLowerCase('tr-TR')),
  )
  return (
    <>
      <PageHeading
        eyebrow="BİLGİYLE YENİ BİR BAKIŞ"
        title="Merakına alan aç."
        description="Arama alışkanlıklarını anlamana destek olan kısa psikoeğitim notları."
      />
      <div className="knowledge-toolbar">
        <label className="search-field">
          <Search size={18} />
          <span className="sr-only">Bilgi merkezinde ara</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bir kavram ara…"
            type="search"
          />
        </label>
        <div className="filter-buttons" aria-label="Konu filtresi">
          {['Tümü', 'Farkındalık', 'Davranış', 'Bilgi okuryazarlığı'].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              className={category === c ? 'active' : ''}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="knowledge-grid">
        {filtered.map((k) => (
          <Card key={k.title}>
            <Badge tone="mint">{k.tag}</Badge>
            <BookOpen className="knowledge-icon" size={23} strokeWidth={1.4} />
            <h2>{k.title}</h2>
            <p>{k.intro}</p>
            <details>
              <summary>
                Biraz daha keşfet <ChevronDown size={16} />
              </summary>
              <div className="knowledge-body">
                <p>{k.body}</p>
                <span>
                  Kaynaklar:{' '}
                  {k.sources.map((id) => (
                    <a key={id} href={`#kaynak-${id}`}>
                      [{id}]{' '}
                    </a>
                  ))}
                </span>
              </div>
            </details>
          </Card>
        ))}
      </div>
      {!filtered.length && (
        <Card>
          <h2>Bu aramada bir içerik bulunamadı.</h2>
          <p>Başka bir kavram deneyebilir veya konu filtresini “Tümü” yapabilirsin.</p>
        </Card>
      )}
      <Note>
        Bu içerikler genel psikoeğitim içindir. Tanı koymaz ve kişisel tıbbi ya da psikolojik öneri
        sunmaz. Kullanılan kavramlar, uygulamanın etkinliğinin kanıtlandığı anlamına gelmez.
      </Note>
      <section className="references">
        <span className="eyebrow">BİLİMSEL DAYANAKLAR VE SINIRLAR</span>
        <h2>Akademik kaynaklar</h2>
        <p>
          Bibliyografik bilgiler ve DOI eşleşmeleri yayıncı ve PubMed kayıtlarından kontrol
          edilmiştir. Dış bağlantıları açmak seni ilgili kaynağın sitesine götürür.
        </p>
        <ol>
          {references.map((r) => (
            <li id={`kaynak-${r.id}`} key={r.id}>
              <span className="reference-number">{r.id.toString().padStart(2, '0')}</span>
              <div>
                <p>{r.citation}</p>
                {r.doi && (
                  <a href={`https://doi.org/${r.doi}`} target="_blank" rel="noopener noreferrer">
                    DOI: {r.doi} <ArrowUpRight size={13} />
                  </a>
                )}
                <a className="source-link" href={r.url} target="_blank" rel="noopener noreferrer">
                  {r.doi ? 'Kaynak kaydı' : 'Açık ders kitabını incele'} <ArrowUpRight size={13} />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
