import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert, Disclaimer, ListenButton, PageHead } from '../components/ui'
import { GUIDES } from '../data/guides'
import { translateGuide } from '../lib/assistant'
import { buildIndex } from '../lib/search'
import { useSettings } from '../lib/settings'

const search = buildIndex(GUIDES)

export function Guides() {
  const { t } = useSettings()
  const [q, setQ] = useState('')
  const list = useMemo(() => (q.trim() ? search(q, 20, 0.3).map((r) => r.guide) : [...GUIDES].sort((a, b) => a.category.localeCompare(b.category))), [q])
  return (
    <div>
      <PageHead title={t('guidesTitle')} subtitle={t('guidesIntro')} />
      <input className="input" style={{ marginBottom: 18 }} placeholder={t('searchGuides')} value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('searchGuides')} dir="auto" />
      {list.length === 0 ? <p className="muted">{t('noGuides')}</p> : (
        <div className="grid grid-2">
          {list.map((g) => (
            <Link key={g.slug} to={`/guides/${g.slug}`} className="card link" dir="ltr" style={{ textAlign: 'left' }}>
              <span className="chip chip-green">{g.category}</span>
              <h3 style={{ marginTop: 8 }}>{g.title}</h3>
              <p className="small muted" style={{ marginTop: 4 }}>{g.summary}</p>
            </Link>
          ))}
        </div>
      )}
      <div style={{ marginTop: 18 }}><Disclaimer /></div>
    </div>
  )
}

/** Blank line = new paragraph; lines starting with "- " = bullet list. */
function Body({ text }) {
  return text.split(/\n\n+/).map((block, i) => {
    const lines = block.split('\n')
    const bullets = lines.filter((l) => l.startsWith('- '))
    const intro = lines.filter((l) => !l.startsWith('- '))
    return (
      <div key={i} style={{ marginTop: 14 }}>
        {intro.length > 0 && <p>{intro.join(' ')}</p>}
        {bullets.length > 0 && <ul className="pad-list">{bullets.map((b) => <li key={b}>{b.slice(2)}</li>)}</ul>}
      </div>
    )
  })
}

export function Guide() {
  const { slug } = useParams()
  const { t, lang, groqKey } = useSettings()
  const [tr, setTr] = useState(null) // { lang, title, summary, body }
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const g = GUIDES.find((x) => x.slug === slug)
  if (!g) return <div className="stack"><Alert>{t('notFound')}</Alert><Link to="/guides" className="btn btn-secondary">{t('navGuides')}</Link></div>

  const shown = tr && tr.lang === lang ? tr : null
  const view = shown || g
  const viewLang = shown ? lang : 'en'
  const translate = async () => {
    setError('')
    if (!groqKey) { setError(t('translateNeedsKey')); return }
    setBusy(true)
    try {
      setTr({ lang, ...(await translateGuide({ guide: g, language: lang, apiKey: groqKey })) })
    } catch (err) {
      setError(t('aiFailed', { msg: err.message }))
    }
    setBusy(false)
  }

  return (
    <article style={{ maxWidth: 800, margin: '0 auto' }}>
      <Link to="/guides" className="small bold">{t('navGuides')}</Link>
      <div className="row no-print" style={{ marginTop: 12 }}>
        {lang !== 'en' && !shown && <button className="btn btn-primary btn-sm" onClick={translate} disabled={busy}>{busy ? t('translating') : t('translate')}</button>}
        {shown && <button className="btn btn-secondary btn-sm" onClick={() => setTr(null)}>{t('showOriginal')}</button>}
        <ListenButton text={[view.title, view.summary, view.body.replace(/^- /gm, '')].join('. ')} lang={viewLang} />
      </div>
      {error && <div style={{ marginTop: 10 }}><Alert onClose={() => setError('')}>{error}</Alert></div>}
      <div className="card" style={{ marginTop: 12 }} lang={viewLang} dir={viewLang === 'ar' ? 'rtl' : 'ltr'}>
        {shown && <p className="alert alert-warning small" style={{ marginBottom: 12 }}>{t('aiTranslated')}</p>}
        <span className="chip chip-green">{g.category}</span>
        <h1 style={{ marginTop: 10 }}>{view.title}</h1>
        <p className="muted" style={{ marginTop: 8, fontSize: '1.08rem' }}>{view.summary}</p>
        <Body text={view.body} />
        <div className="card tight" style={{ marginTop: 24, background: '#f8fafc' }} dir="ltr">
          <p className="bold small">{t('sources')}</p>
          <ul className="small pad-list">
            {g.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></li>)}
          </ul>
          <p className="tiny muted" style={{ marginTop: 8 }}>{t('lastReviewed')}: {g.last_reviewed}</p>
        </div>
      </div>
      <div className="row between" style={{ marginTop: 14 }}>
        <Disclaimer />
        <Link to="/ask" className="btn btn-secondary btn-sm">{t('heroAsk')}</Link>
      </div>
    </article>
  )
}
