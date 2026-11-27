import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, AnswerText, Disclaimer, GuideLinks, ListenButton, PageHead } from '../components/ui'
import { explainDocument } from '../lib/assistant'
import { useSettings } from '../lib/settings'

export default function Explain() {
  const { t, lang, groqKey } = useSettings()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const run = async (e) => {
    e.preventDefault()
    setError('')
    if (text.trim().split(/\s+/).length < 6) { setError(t('tooShort')); return }
    setBusy(true)
    setResult(await explainDocument({ text, language: lang, apiKey: groqKey }))
    setBusy(false)
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }} className="stack">
      <PageHead title={t('explainTitle')} subtitle={t('explainIntro')} />
      <form onSubmit={run} className="card stack-sm">
        <label className="label" htmlFor="doc">{t('pasteHere')}</label>
        <textarea id="doc" className="input" rows="9" maxLength={12000} value={text} onChange={(e) => setText(e.target.value)} dir="auto" />
        <p className="hint">🔒 {t('numbersRemoved')} {t('dontShare')}</p>
        <div className="row">
          <button className="btn btn-primary" disabled={busy}>{busy ? t('explaining') : t('explainBtn')}</button>
          {text && <button type="button" className="btn btn-secondary" onClick={() => { setText(''); setResult(null) }}>{t('remove')}</button>}
        </div>
        <Alert onClose={() => setError('')}>{error}</Alert>
      </form>

      {result && (
        <div className="stack" aria-live="polite">
          {result.warning && <Alert type="warning">{t('aiFailed', { msg: result.warning })}</Alert>}
          {result.by === 'ai' ? (
            <section className="card stack-sm">
              <div className="row between"><span className="chip chip-grey">{t('aiAnswer')}</span><ListenButton text={result.answer.replace(/\[[a-z0-9-]+\]/g, '')} lang={lang} /></div>
              <div className="bubble-bot" style={{ maxWidth: '100%' }}><AnswerText text={result.answer} /></div>
            </section>
          ) : (
            <section className="card">
              {!groqKey && <p className="small">{t('explainNeedsKey')} <Link to="/settings">{t('navSettings')}</Link></p>}
              <GuideLinks guides={result.guides} />
            </section>
          )}
        </div>
      )}

      <section className="card">
        <h2>{t('checklistTitle')}</h2>
        <ul className="pad-list">{t('checklist').map((c) => <li key={c} style={{ padding: '3px 0' }}>{c}</li>)}</ul>
      </section>
      <Disclaimer />
    </div>
  )
}
