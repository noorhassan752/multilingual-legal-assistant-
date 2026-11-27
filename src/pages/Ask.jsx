import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, AnswerText, Disclaimer, GuideLinks, ListenButton } from '../components/ui'
import { ask } from '../lib/assistant'
import { useSettings } from '../lib/settings'

/** Conversation is kept only in memory: it disappears when the page is closed. */
export default function Ask() {
  const { t, lang, groqKey } = useSettings()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [messages, busy])

  const send = async (question) => {
    const q = question.trim()
    if (q.length < 3 || busy) return
    setInput('')
    const history = messages.slice(-6).filter((m) => m.role === 'user' || m.answer).map((m) => ({ role: m.role, content: m.role === 'user' ? m.content : m.answer }))
    setMessages((m) => [...m, { role: 'user', content: q }])
    setBusy(true)
    const res = await ask({ question: q, language: lang, history, apiKey: groqKey })
    setMessages((m) => [...m, { role: 'assistant', ...res, lang }])
    setBusy(false)
  }

  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }}>
      <div className="page-head"><div><h1>{t('askTitle')}</h1><p>{t('askIntro')}</p></div></div>
      {!groqKey && <div style={{ marginBottom: 14 }}><Alert type="info">{t('noKeyAsk')} <Link to="/settings">{t('navSettings')}</Link></Alert></div>}

      <div className="card chat" aria-live="polite">
        {messages.length === 0 && (
          <div className="grid grid-2">
            {t('suggestions').map((s) => <button key={s} className="choice" style={{ textAlign: 'start' }} onClick={() => send(s)}>{s}</button>)}
          </div>
        )}
        {messages.map((m, i) => (m.role === 'user'
          ? <div key={i} className="bubble-user">{m.content}</div>
          : (
            <div key={i} className="stack-sm">
              {m.warning && <Alert type="warning">{t('aiFailed', { msg: m.warning })}</Alert>}
              {m.by === 'ai' ? (
                <>
                  <div className="bubble-bot"><AnswerText text={m.answer} /></div>
                  <div className="row tiny muted"><span className="chip chip-grey">{t('aiAnswer')}</span><ListenButton text={m.answer.replace(/\[[a-z0-9-]+\]/g, '')} lang={m.lang} /></div>
                </>
              ) : (
                <div className="bubble-bot" style={{ whiteSpace: 'normal' }}>
                  {m.guides.length ? <><p className="small bold">{t('matchingGuides')}</p><GuideLinks guides={m.guides} /></> : <p>{t('noMatch')}</p>}
                  <p className="tiny muted" style={{ marginTop: 6 }}><span className="chip chip-grey">{t('guideAnswer')}</span></p>
                </div>
              )}
            </div>
          )))}
        {busy && <p className="small muted">{t('thinking')}</p>}
        <div ref={endRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="row" style={{ marginTop: 12 }}>
        <label htmlFor="q" className="sr-only">{t('askPlaceholder')}</label>
        <input id="q" className="input" style={{ flex: 1 }} maxLength={1000} value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('askPlaceholder')} />
        <button className="btn btn-primary" disabled={busy || input.trim().length < 3}>{t('askBtn')}</button>
      </form>
      <div className="stack-sm" style={{ marginTop: 12 }}>
        <p className="tiny muted">{t('dontShare')}</p>
        <Disclaimer />
      </div>
    </div>
  )
}
