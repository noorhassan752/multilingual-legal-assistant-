/**
 * Guide search (BM25) - finds the guides that best answer a question.
 * Words in a guide's title count 3x, in its summary 2x. Rare words (e.g. "Class M") matter more than common ones.
 */

const STOPWORDS = new Set(
  ('a an the and or of to in on for is are be can do does i my we our you your it this that with as at by from how what when where ' +
    'who which should need needs must will if not have has their they he she them there any about into than then so me us was were am ' +
    'get getting got like also just want know tell please would could').split(' '),
)

const SYNONYMS = {
  permit: ['work'], classm: ['permit'], classr: ['eac'], pin: ['pin', 'kra'], tax: ['tax', 'paye'],
  salary: ['salary', 'pay', 'payroll'], pension: ['nssf'], health: ['shif', 'sha'], nhif: ['shif', 'sha'],
  mpesa: ['mobile', 'money', 'sim'], bank: ['bank', 'account'], id: ['refugee', 'id'],
  asylum: ['asylum', 'seeker'], contract: ['contract', 'written'], degree: ['qualifications', 'recognition'],
  nurse: ['regulated', 'licence'], doctor: ['regulated', 'licence'], court: ['court', 'ruling'],
  kakuma: ['designated', 'movement'], dadaab: ['designated', 'movement'], travel: ['movement'],
  housing: ['housing', 'levy'], privacy: ['data', 'protection'],
  fired: ['dismissal', 'unfair'], dismissed: ['dismissal', 'unfair'], unpaid: ['pay', 'complaint'], lawyer: ['legal', 'aid'],
  // Kiswahili
  hajanilipa: ['unpaid', 'complaint'], hakunilipa: ['unpaid', 'complaint'], sijalipwa: ['unpaid', 'complaint'], kunilipa: ['unpaid', 'pay'],
  bure: ['free'], kisheria: ['legal'], malipo: ['pay'],
  kibali: ['permit', 'work'], kazi: ['work', 'employment'], mshahara: ['salary', 'pay'], kulipwa: ['pay'], ushuru: ['tax', 'kra'], kodi: ['tax'],
  kitambulisho: ['refugee', 'id'], mkimbizi: ['refugee'], wakimbizi: ['refugee'], hifadhi: ['asylum'], benki: ['bank', 'account'],
  simu: ['sim', 'mobile'], laini: ['sim'], mkataba: ['contract', 'written'], mwajiri: ['employer'], kufukuzwa: ['dismissal', 'unfair'],
  wakili: ['legal', 'aid'], msaada: ['help', 'legal', 'aid'], mahakama: ['court'], kusafiri: ['movement'], cheti: ['qualifications'],
  // French
  permis: ['permit', 'work'], travail: ['work', 'employment'], travailler: ['work'], salaire: ['salary', 'pay'], impot: ['tax', 'kra'],
  impots: ['tax'], carte: ['id'], refugie: ['refugee'], asile: ['asylum'], banque: ['bank', 'account'], compte: ['account'],
  contrat: ['contract', 'written'], employeur: ['employer'], licencie: ['dismissal', 'unfair'], licenciement: ['dismissal', 'unfair'],
  avocat: ['legal', 'aid'], aide: ['help', 'aid'], juridique: ['legal'], tribunal: ['court'], deplacement: ['movement'], diplome: ['qualifications', 'recognition'],
  // Somali
  mushaharkii: ['salary', 'unpaid', 'complaint'], sharci: ['legal'], bilaash: ['free'], eryay: ['dismissal', 'unfair'],
  shaqo: ['work', 'employment'], ruqsad: ['permit'], mushahar: ['salary', 'pay'], lacag: ['money', 'pay'], canshuur: ['tax', 'kra'],
  aqoonsi: ['refugee', 'id'], qaxooti: ['refugee'], magangalyo: ['asylum'], bangi: ['bank', 'account'], heshiis: ['contract'],
  qandaraas: ['contract'], loojiye: ['employer'], shaqaale: ['employee'], qareen: ['legal', 'aid'], caawimo: ['help', 'aid'], maxkamad: ['court'],
  safar: ['movement'], shahaado: ['qualifications'],
  // Arabic
  'محاميا': ['legal', 'aid', 'free'], 'مجاني': ['free'], 'مجانيا': ['free'], 'مجانية': ['free'], 'يدفع': ['unpaid', 'pay'], 'فصلني': ['dismissal', 'unfair'],
  'تصريح': ['permit', 'work'], 'عمل': ['work', 'employment'], 'العمل': ['work', 'employment'], 'راتب': ['salary', 'pay'], 'الراتب': ['salary', 'pay'],
  'ضريبة': ['tax', 'kra'], 'الضرائب': ['tax', 'kra'], 'هوية': ['refugee', 'id'], 'بطاقة': ['id'], 'لاجئ': ['refugee'], 'اللاجئين': ['refugee'],
  'لجوء': ['asylum'], 'اللجوء': ['asylum'], 'بنك': ['bank', 'account'], 'حساب': ['account'], 'عقد': ['contract', 'written'], 'العقد': ['contract'],
  'صاحب': ['employer'], 'فصل': ['dismissal', 'unfair'], 'محامي': ['legal', 'aid'], 'مساعدة': ['help', 'aid'], 'قانونية': ['legal'],
  'محكمة': ['court'], 'المحكمة': ['court'], 'سفر': ['movement'], 'شهادة': ['qualifications'], 'شريحة': ['sim'], 'هاتف': ['sim', 'mobile'],
}

const stem = (w) => (w.length > 4 && /^[a-z0-9]+$/.test(w) ? w.replace(/(ing|es|s)$/, '') : w)

// Accents removed (e.g. "impôt" -> "impot"); Arabic and other scripts are kept, so questions in any of the 5 languages can be matched.
export function tokenize(text) {
  const plain = (text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '')
    // a few phrases that mean "not paid" (French "pas payé" would otherwise look like the tax "PAYE")
    .replace(/\bpas (ete )?payee?s?\b/g, ' unpaid ').replace(/\bima siin\b/g, ' unpaid ')
  const words = plain.replaceAll('class m', 'classm').replaceAll('class r', 'classr').replaceAll('m-pesa', 'mpesa').match(/[\p{L}\p{N}]+/gu) || []
  return words.filter((w) => w.length >= 2 && !STOPWORDS.has(w)).map(stem)
}

const STEMMED_SYNONYMS = Object.fromEntries(Object.entries(SYNONYMS).map(([k, v]) => [tokenize(k)[0] || k, v]))

function expand(tokens) {
  const out = [...tokens]
  for (const t of tokens) for (const s of STEMMED_SYNONYMS[t] || []) out.push(stem(s))
  return out
}

export function buildIndex(guides, k1 = 1.4, b = 0.75) {
  const docs = guides.map((g) => {
    const counts = new Map()
    const add = (text, times) => tokenize(text).forEach((t) => counts.set(t, (counts.get(t) || 0) + times))
    add(g.title, 3)
    add(g.summary, 2)
    add(g.body, 1)
    add(g.category, 1)
    return counts
  })
  const lengths = docs.map((d) => [...d.values()].reduce((a, v) => a + v, 0))
  const avg = lengths.reduce((a, v) => a + v, 0) / Math.max(1, lengths.length)
  const df = new Map()
  docs.forEach((d) => d.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)))
  const n = docs.length
  const idf = (t) => Math.log(1 + (n - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5))

  return function search(query, topK = 3, minScore = 0.5) {
    const terms = [...new Set(expand(tokenize(query)))]
    if (!terms.length) return []
    return guides
      .map((g, i) => {
        let s = 0
        for (const t of terms) {
          const tf = docs[i].get(t) || 0
          if (tf) s += idf(t) * (tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * lengths[i]) / avg))
        }
        return { guide: g, score: s }
      })
      .filter((r) => r.score >= minScore)
      .sort((a, z) => z.score - a.score)
      .slice(0, topK)
  }
}
