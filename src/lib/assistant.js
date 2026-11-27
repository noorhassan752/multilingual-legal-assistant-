/**
 * The assistant answers ONLY from the sourced guides, in the user's language.
 *   - Always (no key, works offline): multilingual guide search -> matching guides.
 *   - Optional (user's own free Groq key): a short written answer grounded in those guides, with citations;
 *     document explanation; guide translation. If the AI fails, the guide results are shown instead.
 * The key stays in this browser; it is sent only to Groq. Document text is redacted before it is sent.
 */
import { GUIDES } from '../data/guides'
import { redact } from './privacy'
import { buildIndex } from './search'

const search = buildIndex(GUIDES)
export const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'
export const MODEL = 'llama-3.3-70b-versatile'
export const LANGUAGE_NAMES = { en: 'English', sw: 'Kiswahili', so: 'Somali', ar: 'Arabic', fr: 'French' }

const RULES = `STRICT RULES
1. Use ONLY the facts in the CONTEXT guides. Do not use outside knowledge about laws, fees, rates or deadlines.
2. Cite the guides you used with their tag in square brackets, e.g. [class-m-permit]. Keep the tags in English exactly as given.
3. If the CONTEXT does not answer the question, say you don't have verified information and suggest a free legal aid organisation (National Legal Aid Service, Refugee Consortium of Kenya, Kituo Cha Sheria) or the right office (Department of Refugee Services, Directorate of Immigration Services, KRA, the county labour office).
4. Use short sentences and simple words. Give numbered steps for "how" questions. Under 200 words.
5. Never ask for or repeat ID, permit, PIN or phone numbers. Never advise working without a required permit, using someone else's SIM or account, or avoiding tax.
6. Reply ONLY in {language}. Keep official names unchanged (Class M, KRA PIN, eCitizen, eFNS, iTax, NSSF, SHA, DRS, UNHCR).
7. End with one short line saying this is general information, not legal advice (in {language}).`

const ASK_PROMPT = `You are a multilingual legal information assistant for refugees and asylum seekers in Kenya, about work, documents, pay and getting help.
${RULES}

CONTEXT
{context}`

const EXPLAIN_PROMPT = `You explain documents (letters, contracts, notices) to refugees in Kenya in plain language.
Explain: 1) what the document is and who sent it, 2) the key points, dates, amounts and deadlines, 3) what the reader should do next, 4) anything in it that conflicts with the CONTEXT guides (for example no written terms, unequal pay, a fee for a Class M permit).
Some numbers were replaced with [removed] for privacy - do not guess them.
${RULES}

CONTEXT
{context}`

const KEYWORDS_PROMPT = 'Translate this question into short English search keywords about Kenyan work, refugee, tax or legal topics. Reply with the keywords only, on one line.'

const TRANSLATE_PROMPT = `Translate the user's text into {language} in simple, clear language for a refugee in Kenya.
Keep official names, laws, section numbers, amounts, dates and web addresses unchanged (Class M, KRA PIN, eCitizen, eFNS, iTax, NSSF, SHA, SHIF, DRS, UNHCR, KSh).
Keep paragraph breaks and lines starting with "- ". Reply with the translation only.`

function errorFor(status) {
  if (status === 401) return 'the Groq API key was rejected - check it in Settings'
  if (status === 429) return 'the free Groq limit was reached - try again in a minute'
  return `AI service error ${status}`
}

async function chat({ messages, apiKey, temperature = 0.2, fetchImpl = fetch }) {
  const res = await fetchImpl(GROQ_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model: MODEL, temperature, messages }),
  })
  if (!res.ok) throw new Error(errorFor(res.status))
  const data = await res.json()
  const text = data?.choices?.[0]?.message?.content
  if (!text) throw new Error('empty answer from the AI service')
  return text.trim()
}

const contextOf = (guides) => guides.map((g) => `[${g.slug}] ${g.title} (last reviewed ${g.last_reviewed})\n${g.body}`).join('\n\n')
const system = (prompt, language, guides) => prompt.replaceAll('{language}', LANGUAGE_NAMES[language] || 'English').replace('{context}', contextOf(guides))

export function findGuides(text, topK = 3) {
  return search(text, topK).map((r) => r.guide)
}

/**
 * Returns { by: 'ai' | 'guides', answer?, guides, warning? }.
 * Without a key (or if AI fails) the caller shows the guides list in the user's language.
 */
export async function ask({ question, language = 'en', history = [], apiKey = '', fetchImpl }) {
  const lastUser = [...history].reverse().find((t) => t.role === 'user')?.content || ''
  let guides = findGuides(`${question} ${lastUser}`)
  if (!apiKey) return { by: 'guides', guides }
  try {
    if (!guides.length && language !== 'en') {
      // Question in another language with words our dictionary doesn't know: get English keywords, then search again.
      const keywords = await chat({ messages: [{ role: 'system', content: KEYWORDS_PROMPT }, { role: 'user', content: question.slice(0, 500) }], apiKey, temperature: 0, fetchImpl })
      guides = findGuides(keywords)
    }
    if (!guides.length) return { by: 'guides', guides }
    const messages = [
      { role: 'system', content: system(ASK_PROMPT, language, guides) },
      ...history.slice(-4).filter((t) => t.role === 'user' || t.role === 'assistant').map((t) => ({ role: t.role, content: String(t.content).slice(0, 1500) })),
      { role: 'user', content: question },
    ]
    return { by: 'ai', answer: await chat({ messages, apiKey, fetchImpl }), guides }
  } catch (err) {
    return { by: 'guides', guides, warning: err.message }
  }
}

/** Explains a pasted document. The text is redacted first. Returns { by, answer?, guides, warning?, sentText }. */
export async function explainDocument({ text, language = 'en', apiKey = '', fetchImpl }) {
  const clean = redact(text).slice(0, 8000)
  const guides = findGuides(clean, 4)
  const fallback = guides.length ? guides : findGuides('contract employment written pay', 3)
  if (!apiKey) return { by: 'guides', guides: fallback, sentText: '' }
  try {
    const answer = await chat({ messages: [{ role: 'system', content: system(EXPLAIN_PROMPT, language, fallback) }, { role: 'user', content: clean }], apiKey, fetchImpl })
    return { by: 'ai', answer, guides: fallback, sentText: clean }
  } catch (err) {
    return { by: 'guides', guides: fallback, warning: err.message, sentText: '' }
  }
}

/** Translates a guide's title, summary and body. Throws on failure. */
export async function translateGuide({ guide, language, apiKey, fetchImpl }) {
  if (!LANGUAGE_NAMES[language] || language === 'en') throw new Error('choose a language other than English')
  if (!apiKey) throw new Error('no AI key')
  const sep = '\n@@@\n'
  const out = await chat({
    messages: [
      { role: 'system', content: TRANSLATE_PROMPT.replace('{language}', LANGUAGE_NAMES[language]) + ' The text has three parts separated by a line containing only @@@ - keep the separators.' },
      { role: 'user', content: [guide.title, guide.summary, guide.body].join(sep) },
    ],
    apiKey, temperature: 0.1, fetchImpl,
  })
  const parts = out.split(/\n?@@@\n?/).map((p) => p.trim())
  if (parts.length !== 3 || parts.some((p) => !p)) throw new Error('the translation was incomplete - please try again')
  return { title: parts[0], summary: parts[1], body: parts[2] }
}
