import { Link, useParams } from 'react-router-dom'
import { Alert, Disclaimer, ListenButton } from '../components/ui'
import { GUIDES } from '../data/guides'
import { CONTACTS } from '../data/rights'
import { SITUATIONS } from '../data/situations'
import { useSettings } from '../lib/settings'

export default function Situation() {
  const { id } = useParams()
  const { t, lang } = useSettings()
  const s = SITUATIONS.find((x) => x.id === id)
  if (!s) return <div className="stack"><Alert>{t('notFound')}</Alert><Link to="/" className="btn btn-secondary">{t('backHome')}</Link></div>

  const text = s.text[lang] || s.text.en
  const guides = s.guides.map((slug) => GUIDES.find((g) => g.slug === slug)).filter(Boolean)
  const contacts = s.contacts.map((cid) => CONTACTS.find((c) => c.id === cid)).filter(Boolean)
  const spoken = [text.title, text.summary, ...text.steps.map((st, i) => `${t('step')} ${i + 1}. ${st}`)].join('. ')

  return (
    <article style={{ maxWidth: 860, margin: '0 auto' }} className="stack">
      <Link to="/" className="small bold">{lang === 'ar' ? '→' : '←'} {t('navHome')}</Link>
      <div className="card stack-sm">
        <div className="row between">
          <h1><span aria-hidden="true">{s.icon} </span>{text.title}</h1>
          <ListenButton text={spoken} lang={lang} />
        </div>
        <p style={{ fontSize: '1.08rem' }}>{text.summary}</p>
      </div>

      <section className="card">
        <h2>{t('whatToDo')}</h2>
        <ol className="big-steps" style={{ marginTop: 8 }}>
          {text.steps.map((step) => <li key={step}><span>{step}</span></li>)}
        </ol>
      </section>

      <section className="card">
        <h2>{t('whoCanHelp')}</h2>
        <ul className="list" style={{ marginTop: 6 }}>
          {contacts.map((c) => (
            <li key={c.id}>
              <p className="bold" dir="ltr" style={{ textAlign: 'start' }}>{c.name}</p>
              <p className="small">{c.text[lang] || c.text.en}</p>
              <div className="row small" style={{ marginTop: 4 }}>
                {c.url && <a href={c.url} target="_blank" rel="noreferrer">{t('website')}</a>}
                {c.phone && <a href={`tel:${c.phone}`}>{t('callFree')}: <span dir="ltr">{c.phoneLabel}</span></a>}
              </div>
            </li>
          ))}
        </ul>
        <Link to="/help" className="small bold" style={{ display: 'inline-block', marginTop: 8 }}>{t('navHelp')}</Link>
      </section>

      <section className="card">
        <h2>{t('readMore')}</h2>
        <ul className="list" style={{ marginTop: 6 }}>
          {guides.map((g) => (
            <li key={g.slug}>
              <Link to={`/guides/${g.slug}`} className="bold" dir="ltr">{g.title}</Link>
              <p className="tiny muted">{t('sources')}: {g.sources.length} - {t('lastReviewed')} <span dir="ltr">{g.last_reviewed}</span></p>
            </li>
          ))}
        </ul>
      </section>
      <Disclaimer />
    </article>
  )
}
