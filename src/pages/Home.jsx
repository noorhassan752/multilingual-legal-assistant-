import { Link } from 'react-router-dom'
import { Disclaimer } from '../components/ui'
import { SITUATIONS } from '../data/situations'
import { LANGS, UI } from '../i18n/ui'
import { useSettings } from '../lib/settings'

export function LanguagePicker({ big = false }) {
  const { lang, update, t } = useSettings()
  return (
    <div>
      {big && (
        <h2 style={{ marginBottom: 12, display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}>
          {LANGS.map((l) => <bdi key={l.code} lang={l.code} dir={l.dir}>{UI[l.code].chooseLanguage}</bdi>)}
        </h2>
      )}
      <div className="lang-grid" role="radiogroup" aria-label={t('chooseLanguage')}>
        {LANGS.map((l) => (
          <button key={l.code} type="button" role="radio" aria-checked={lang === l.code} className={`lang-btn ${lang === l.code ? 'on' : ''}`}
            onClick={() => update({ lang: l.code, chosen: true })} lang={l.code} dir={l.dir}>
            {l.native}<small>{l.name}</small>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const { t, lang, chosen } = useSettings()

  return (
    <div>
      {!chosen && (
        <section className="card" style={{ marginBottom: 20 }}>
          <LanguagePicker big />
        </section>
      )}
      <section className="hero full-bleed" style={{ marginTop: chosen ? -28 : 0 }}>
        <div className="container" style={{ display: 'block' }}>
          <span className="eyebrow">PLP x ILO Mini Hackathon - Track 2</span>
          <h1 style={{ maxWidth: 760 }}>{t('heroTitle')}</h1>
          <p className="lead">{t('heroText')}</p>
          <div className="row" style={{ marginTop: 26 }}>
            <Link to="/ask" className="btn btn-sun">{t('heroAsk')}</Link>
            <Link to="/help" className="btn btn-outline">{t('heroHelp')}</Link>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: 14 }}>{t('whatHelp')}</h2>
        <div className="grid grid-2">
          {SITUATIONS.map((s) => {
            const text = s.text[lang] || s.text.en
            return (
              <Link key={s.id} to={`/situation/${s.id}`} className="card link tile">
                <span className="icon" aria-hidden="true">{s.icon}</span>
                <span>
                  <h3>{text.title}</h3>
                  <p className="small muted" style={{ marginTop: 4 }}>{text.summary}</p>
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="grid grid-3" style={{ marginTop: 24 }}>
        <Link to="/rights" className="card link"><h3>⚖️ {t('navRights')}</h3><p className="small muted" style={{ marginTop: 4 }}>{t('rightsIntro')}</p></Link>
        <Link to="/explain" className="card link"><h3>📄 {t('navExplain')}</h3><p className="small muted" style={{ marginTop: 4 }}>{t('explainIntro')}</p></Link>
        <Link to="/help" className="card link"><h3>🤝 {t('navHelp')}</h3><p className="small muted" style={{ marginTop: 4 }}>{t('helpIntro')}</p></Link>
      </section>
      <div style={{ marginTop: 20 }}><Disclaimer /></div>
    </div>
  )
}
