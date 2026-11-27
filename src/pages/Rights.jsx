import { Link } from 'react-router-dom'
import { Disclaimer, ListenButton, PageHead } from '../components/ui'
import { CONTACTS, RIGHTS } from '../data/rights'
import { useSettings } from '../lib/settings'

export function Rights() {
  const { t, lang } = useSettings()
  const spoken = RIGHTS.map((r) => (r.text[lang] || r.text.en).join('. ')).join('. ')
  return (
    <div className="stack">
      <PageHead title={t('rightsTitle')} subtitle={t('rightsIntro')} action={<ListenButton text={spoken} lang={lang} />} />
      <div className="grid grid-2">
        {RIGHTS.map((r) => {
          const [title, body] = r.text[lang] || r.text.en
          return (
            <div key={r.id} className="card stack-sm">
              <h3>✓ {title}</h3>
              <p className="small">{body}</p>
              <Link to={`/guides/${r.guide}`} className="tiny bold">{t('sources')}</Link>
            </div>
          )
        })}
      </div>
      <Disclaimer />
    </div>
  )
}

export function Help() {
  const { t, lang } = useSettings()
  return (
    <div className="stack">
      <PageHead title={t('helpTitle')} subtitle={t('helpIntro')} />
      <div className="grid grid-2">
        {CONTACTS.map((c) => (
          <div key={c.id} className="card stack-sm">
            <h3 dir="ltr" style={{ textAlign: 'start' }}>{c.name}</h3>
            <p className="small"><b>{t('helpsWith')}:</b> {c.text[lang] || c.text.en}</p>
            <div className="row small">
              {c.url && <a className="btn btn-secondary btn-sm" href={c.url} target="_blank" rel="noreferrer">{t('website')}</a>}
              {c.phone && <a className="btn btn-primary btn-sm" href={`tel:${c.phone}`}>{t('callFree')}: <span dir="ltr">{c.phoneLabel}</span></a>}
            </div>
          </div>
        ))}
      </div>
      <Disclaimer />
    </div>
  )
}
