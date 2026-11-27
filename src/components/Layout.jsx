import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LANGS } from '../i18n/ui'
import { useSettings } from '../lib/settings'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { t, lang, update, saveError } = useSettings()
  useEffect(() => setOpen(false), [location.pathname])

  const links = [['/', t('navHome')], ['/rights', t('navRights')], ['/ask', t('navAsk')], ['/explain', t('navExplain')], ['/help', t('navHelp')], ['/guides', t('navGuides')], ['/settings', t('navSettings')]]

  return (
    <div className="app">
      <header className="header">
        {saveError && <div className="banner">Your browser blocked saving settings.</div>}
        <div className="container">
          <Link to="/" className="logo"><img src="/favicon.svg" alt="" />{t('appName')}</Link>
          <nav className="nav" aria-label="Main">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </nav>
          <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
            <label htmlFor="lang-top" className="sr-only">{t('languageLabel')}</label>
            <select id="lang-top" className="lang-select" value={lang} onChange={(e) => update({ lang: e.target.value, chosen: true })}>
              {LANGS.map((l) => <option key={l.code} value={l.code}>{l.native}</option>)}
            </select>
            <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" d={open ? 'M6 6l12 12M6 18L18 6' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </nav>
        )}
        {lang !== 'en' && <div className="banner" style={{ background: 'var(--blue-bg)', color: '#075985' }}>{t('draftTranslation')}</div>}
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          <span>{t('footer')}</span>
          <span>SDG 8 - SDG 10 - SDG 16</span>
        </div>
      </footer>
    </div>
  )
}
