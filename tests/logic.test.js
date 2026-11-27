import { describe, expect, it } from 'vitest'
import { GUIDES } from '../src/data/guides'
import { CONTACTS, RIGHTS } from '../src/data/rights'
import { SITUATIONS } from '../src/data/situations'
import { LANGS, UI } from '../src/i18n/ui'
import { ask, explainDocument, GROQ_URL, translateGuide } from '../src/lib/assistant'
import { redact } from '../src/lib/privacy'
import { buildIndex, tokenize } from '../src/lib/search'
import { guessLanguage, translator } from '../src/lib/settings'
import { pickVoice } from '../src/lib/speech'

const CODES = LANGS.map((l) => l.code)
const SLUGS = new Set(GUIDES.map((g) => g.slug))
const CONTACT_IDS = new Set(CONTACTS.map((c) => c.id))

describe('translations are complete', () => {
  it('every language has exactly the English interface keys, with the same list lengths', () => {
    const keys = Object.keys(UI.en).sort()
    for (const code of CODES) {
      expect(Object.keys(UI[code]).sort(), code).toEqual(keys)
      for (const k of keys) {
        const en = UI.en[k]
        const v = UI[code][k]
        if (Array.isArray(en)) expect(v.length, `${code}.${k}`).toBe(en.length)
        else expect(typeof v === 'string' && v.trim().length > 0, `${code}.${k}`).toBe(true)
        if (typeof en === 'string' && en.includes('{msg}')) expect(v, `${code}.${k}`).toContain('{msg}')
      }
    }
  })
  it('situations are complete in every language and link to real guides and contacts', () => {
    for (const s of SITUATIONS) {
      for (const code of CODES) {
        const t = s.text[code]
        expect(t?.title && t.summary, `${s.id}.${code}`).toBeTruthy()
        expect(t.steps.length, `${s.id}.${code}`).toBe(s.text.en.steps.length)
      }
      s.guides.forEach((g) => expect(SLUGS.has(g), g).toBe(true))
      s.contacts.forEach((c) => expect(CONTACT_IDS.has(c), c).toBe(true))
    }
  })
  it('rights and contacts are complete in every language', () => {
    for (const r of RIGHTS) {
      expect(SLUGS.has(r.guide), r.guide).toBe(true)
      for (const code of CODES) expect(r.text[code]?.length, `${r.id}.${code}`).toBe(2)
    }
    for (const c of CONTACTS) {
      for (const code of CODES) expect(c.text[code], `${c.id}.${code}`).toBeTruthy()
      expect(c.url === '' || /^https?:\/\//.test(c.url)).toBe(true)
    }
  })
  it('every guide has https sources and a review date', () => {
    for (const g of GUIDES) {
      expect(g.sources.length, g.slug).toBeGreaterThan(0)
      expect(g.sources.every((s) => s.url.startsWith('https://')), g.slug).toBe(true)
      expect(g.last_reviewed).toBe('2026-11-26')
    }
  })
  it('only Arabic is right-to-left', () => {
    expect(LANGS.filter((l) => l.dir === 'rtl').map((l) => l.code)).toEqual(['ar'])
  })
})

describe('settings helpers', () => {
  it('translator falls back to English and fills placeholders', () => {
    const t = translator('sw')
    expect(t('askBtn')).toBe('Uliza')
    expect(t('aiFailed', { msg: 'X' })).toContain('(X)')
    expect(translator('xx')('askBtn')).toBe('Ask')
    expect(t('no-such-key')).toBe('no-such-key')
  })
  it('guesses the language from the browser', () => {
    expect(guessLanguage(['fr-FR', 'en'])).toBe('fr')
    expect(guessLanguage(['de-DE', 'sw-KE'])).toBe('sw')
    expect(guessLanguage(['de-DE'])).toBe('en')
    expect(guessLanguage([])).toBe('en')
  })
  it('picks a voice for the language or none', () => {
    const voices = [{ lang: 'en-US' }, { lang: 'fr-FR' }, { lang: 'sw-KE' }]
    expect(pickVoice(voices, 'fr').lang).toBe('fr-FR')
    expect(pickVoice(voices, 'sw').lang).toBe('sw-KE')
    expect(pickVoice(voices, 'so')).toBeNull()
    expect(pickVoice(undefined, 'en')).toBeNull()
  })
})

describe('multilingual guide search', () => {
  const search = buildIndex(GUIDES)
  const top = (q, n = 1) => search(q).slice(0, n).map((r) => r.guide.slug)
  it('keeps Arabic letters and removes accents', () => {
    expect(tokenize('Impôt réfugié')).toEqual(['impot', 'refugie'])
    expect(tokenize('تصريح العمل')).toEqual(['تصريح', 'العمل'])
  })
  it.each([
    ['en', 'Can I register a SIM card with my Refugee ID?', 'payments-banking'],
    ['sw', 'Je, ninaweza kusajili laini ya simu kwa kitambulisho changu cha mkimbizi?', 'payments-banking'],
    ['so', 'Ma ku diiwaangelin karaa SIM kaarka aqoonsigayga qaxootiga?', 'payments-banking'],
    ['ar', 'هل يمكنني تسجيل شريحة هاتف ببطاقة هوية اللاجئ؟', 'payments-banking'],
    ['fr', 'Puis-je enregistrer une carte SIM avec ma carte de réfugié ?', 'payments-banking'],
    ['sw', 'Mwajiri wangu hajanilipa. Nifanye nini?', 'workers-rights'],
    ['so', 'Loo-shaqeeyahaygu ima siin mushaharkii.', 'workers-rights'],
    ['fr', "Mon employeur ne m'a pas payé.", 'workers-rights'],
    ['ar', 'صاحب العمل لم يدفع لي راتبي. ماذا أفعل؟', 'workers-rights'],
    ['ar', 'أين أجد محامياً مجانياً؟', 'free-legal-aid'],
    ['sw', 'Ninaweza kupata wapi msaada wa kisheria bure?', 'free-legal-aid'],
    ['so', 'Sideen u helaa KRA PIN?', 'kra-pin-refugees'],
  ])('%s: %s', (lang, q, slug) => {
    expect(top(q)).toEqual([slug])
  })
  it.each(['How do I get a Class M work permit?', 'Ninapataje kibali cha kazi cha Class M?', 'كيف أحصل على تصريح العمل من الفئة Class M؟', 'Comment obtenir un permis de travail Class M ?', 'Sideen ku helaa ruqsadda shaqada Class M?'])('Class M in any language: %s', (q) => {
    expect(top(q, 2)).toContain('class-m-permit')
  })
  it('ignores unrelated questions', () => {
    expect(search('what is the weather in Mombasa tomorrow')).toEqual([])
    expect(search('hali ya hewa kesho Mombasa')).toEqual([])
  })
})

describe('privacy', () => {
  it('removes phone numbers, long numbers, emails and KRA PINs but keeps dates and amounts', () => {
    const out = redact('Call 0712 345 678 or +254 712 345 678. ID 12345678. PIN A123456789B. Email jo.doe@mail.com. Start 2026-12-01. Pay KSh 45,000 or 120000.')
    expect(out).not.toMatch(/0712|345 678|12345678|A123456789B|jo\.doe/)
    expect(out).toContain('2026-12-01')
    expect(out).toContain('45,000')
    expect(out).toContain('120000')
    expect(out.match(/\[removed\]/g).length).toBe(5)
  })
})

describe('assistant', () => {
  const reply = (content) => async () => ({ ok: true, json: async () => ({ choices: [{ message: { content } }] }) })
  const recorder = (contents) => {
    const calls = []
    let i = 0
    const fetchImpl = async (url, opts) => { calls.push({ url, opts, body: JSON.parse(opts.body) }); return reply(contents[Math.min(i++, contents.length - 1)])() }
    return { calls, fetchImpl }
  }

  it('without a key returns matching guides only and calls nothing', async () => {
    const { calls, fetchImpl } = recorder(['x'])
    const r = await ask({ question: 'Ninaweza kupata wapi msaada wa kisheria bure?', language: 'sw', fetchImpl })
    expect(r.by).toBe('guides')
    expect(r.guides[0].slug).toBe('free-legal-aid')
    expect(calls.length).toBe(0)
  })
  it('with a key answers in the chosen language from the matching guides', async () => {
    const { calls, fetchImpl } = recorder(['Jibu [class-m-permit]'])
    const r = await ask({ question: 'Ninapataje kibali cha Class M?', language: 'sw', apiKey: 'gsk_x', fetchImpl })
    expect(r.by).toBe('ai')
    expect(calls[0].url).toBe(GROQ_URL)
    expect(calls[0].opts.headers.Authorization).toBe('Bearer gsk_x')
    expect(calls[0].body.messages[0].content).toContain('Reply ONLY in Kiswahili')
    expect(calls[0].body.messages[0].content).toContain('[class-m-permit]')
  })
  it('asks the AI for English keywords when the question words are unknown', async () => {
    const { calls, fetchImpl } = recorder(['work permit Class M', 'Jawaab [class-m-permit]'])
    const r = await ask({ question: 'Waxaan doonayaa warqad oggolaansho', language: 'so', apiKey: 'k', fetchImpl })
    expect(calls.length).toBe(2)
    expect(r.by).toBe('ai')
    expect(r.guides.map((g) => g.slug)).toContain('class-m-permit')
  })
  it('falls back to guides with a warning when the key is rejected', async () => {
    const r = await ask({ question: 'Class M permit?', apiKey: 'bad', fetchImpl: async () => ({ ok: false, status: 401 }) })
    expect(r.by).toBe('guides')
    expect(r.warning).toMatch(/rejected/)
    expect(r.guides.length).toBeGreaterThan(0)
  })
  it('explains documents after removing personal numbers', async () => {
    const { calls, fetchImpl } = recorder(['Maelezo'])
    const r = await explainDocument({ text: 'Employment contract. Salary KSh 40,000. Employee ID 12345678, phone 0712345678. Probation 3 months.', language: 'sw', apiKey: 'k', fetchImpl })
    expect(r.by).toBe('ai')
    const sent = calls[0].body.messages[1].content
    expect(sent).not.toMatch(/12345678|0712345678/)
    expect(sent).toContain('[removed]')
    expect(calls[0].body.messages[0].content).toContain('Kiswahili')
    const offline = await explainDocument({ text: 'Your work permit application', language: 'fr' })
    expect(offline.by).toBe('guides')
    expect(offline.guides.length).toBeGreaterThan(0)
  })
  it('translates a guide in three parts and rejects broken output', async () => {
    const g = GUIDES[0]
    const ok = await translateGuide({ guide: g, language: 'fr', apiKey: 'k', fetchImpl: reply('Titre\n@@@\nRésumé\n@@@\nCorps') })
    expect(ok).toEqual({ title: 'Titre', summary: 'Résumé', body: 'Corps' })
    await expect(translateGuide({ guide: g, language: 'fr', apiKey: 'k', fetchImpl: reply('only one part') })).rejects.toThrow(/incomplete/)
    await expect(translateGuide({ guide: g, language: 'en', apiKey: 'k' })).rejects.toThrow()
  })
})
