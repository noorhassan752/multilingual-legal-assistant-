/**
 * Settings saved in this browser: language and the optional Groq key. Questions and documents are never saved.
 * Also applies the language to the page (<html lang> and dir="rtl" for Arabic).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LANGS, UI } from '../i18n/ui'

const KEY = 'multilingual-legal-assistant:v1'
const DEFAULTS = { lang: 'en', groqKey: '', chosen: false }

export function guessLanguage(list = typeof navigator !== 'undefined' ? navigator.languages || [navigator.language] : []) {
  for (const l of list || []) {
    const code = String(l || '').slice(0, 2).toLowerCase()
    if (UI[code]) return code
  }
  return 'en'
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const s = { ...DEFAULTS, ...JSON.parse(raw) }
      return { ...s, lang: UI[s.lang] ? s.lang : 'en', groqKey: typeof s.groqKey === 'string' ? s.groqKey : '' }
    }
  } catch { /* storage blocked: use defaults */ }
  return { ...DEFAULTS, lang: guessLanguage() }
}

/** t('key') -> text in the current language, falling back to English. {name} placeholders are filled from vars. */
export function translator(lang) {
  return (key, vars = {}) => {
    const value = UI[lang]?.[key] ?? UI.en[key] ?? key
    return typeof value === 'string' ? value.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : value
  }
}

const Ctx = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(load)
  const [saveError, setSaveError] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
    const info = LANGS.find((l) => l.code === settings.lang) || LANGS[0]
    document.documentElement.lang = info.code
    document.documentElement.dir = info.dir
  }, [settings])

  const update = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), [])
  const reset = useCallback(() => setSettings({ ...DEFAULTS, lang: settings.lang }), [settings.lang])
  const value = useMemo(() => ({ ...settings, update, reset, saveError, t: translator(settings.lang) }), [settings, update, reset, saveError])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSettings() {
  return useContext(Ctx)
}
