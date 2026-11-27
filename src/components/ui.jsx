/* Small reusable UI pieces (plain CSS classes from styles.css). */
import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GUIDES } from '../data/guides'
import { useSettings } from '../lib/settings'
import { speak, stopSpeaking } from '../lib/speech'

export function Alert({ type = 'error', children, onClose }) {
  if (!children) return null
  return (
    <div className={`alert alert-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <div>{children}</div>
      {onClose && <button onClick={onClose} aria-label="Dismiss">x</button>}
    </div>
  )
}

export function PageHead({ title, subtitle, action }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Disclaimer() {
  const { t } = useSettings()
  return <p className="disclaimer">{t('disclaimer')}</p>
}

/** Reads text aloud in the given language, if the device has a voice for it. */
export function ListenButton({ text, lang }) {
  const { t } = useSettings()
  const [state, setState] = useState('idle') // idle | speaking | novoice
  useEffect(() => () => stopSpeaking(), [])
  useEffect(() => { stopSpeaking(); setState('idle') }, [text, lang])
  const toggle = () => {
    if (state === 'speaking') { stopSpeaking(); setState('idle'); return }
    setState(speak(text, lang, () => setState('idle')) ? 'speaking' : 'novoice')
  }
  return (
    <span className="row no-print" style={{ gap: 8 }}>
      <button type="button" className="btn btn-secondary btn-sm" onClick={toggle} aria-pressed={state === 'speaking'}>
        {state === 'speaking' ? `■ ${t('stop')}` : `🔊 ${t('listen')}`}
      </button>
      {state === 'novoice' && <span className="tiny muted" role="status">{t('noVoice')}</span>}
    </span>
  )
}

const SLUGS = new Set(GUIDES.map((g) => g.slug))

/** Turns [guide-slug] citations in an answer into links. */
export function AnswerText({ text }) {
  const parts = text.split(/\[([a-z0-9-]+)\]/g)
  return parts.map((p, i) => (i % 2 === 1 && SLUGS.has(p)
    ? <Link key={i} to={`/guides/${p}`} className="cite">{p}</Link>
    : <Fragment key={i}>{i % 2 === 1 ? `[${p}]` : p}</Fragment>))
}

export function GuideLinks({ guides }) {
  return (
    <ul className="list">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link to={`/guides/${g.slug}`} className="bold" dir="ltr">{g.title}</Link>
          <p className="small muted" dir="ltr">{g.summary}</p>
        </li>
      ))}
    </ul>
  )
}
