import { useState } from 'react'
import { Alert, PageHead } from '../components/ui'
import { useSettings } from '../lib/settings'
import { LanguagePicker } from './Home'

export default function Settings() {
  const { t, groqKey, update, reset } = useSettings()
  const [showKey, setShowKey] = useState(false)
  const [msg, setMsg] = useState('')

  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }} className="stack">
      <PageHead title={t('settingsTitle')} />
      <Alert type="success" onClose={() => setMsg('')}>{msg}</Alert>

      <section className="card stack-sm">
        <h2>{t('languageLabel')}</h2>
        <LanguagePicker />
      </section>

      <section className="card stack">
        <h2>{t('aiKeyTitle')}</h2>
        <p className="small muted">{t('aiKeyText')} <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer">console.groq.com/keys</a></p>
        <div className="row" style={{ alignItems: 'flex-end' }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <label className="label" htmlFor="key">Groq API key</label>
            <input id="key" type={showKey ? 'text' : 'password'} autoComplete="off" className="input" dir="ltr" value={groqKey}
              onChange={(e) => update({ groqKey: e.target.value.trim() })} placeholder="gsk_..." />
          </div>
          <button type="button" className="btn btn-secondary" onClick={() => setShowKey(!showKey)}>{showKey ? t('hide') : t('show')}</button>
          {groqKey && <button type="button" className="btn btn-danger" onClick={() => update({ groqKey: '' })}>{t('remove')}</button>}
        </div>
      </section>

      <section className="card stack-sm">
        <h2>{t('privacyTitle')}</h2>
        <p className="small">{t('privacyText')}</p>
        <div><button className="btn btn-danger" onClick={() => { reset(); setShowKey(false); setMsg(t('resetDone')) }}>{t('resetBtn')}</button></div>
      </section>
    </div>
  )
}
