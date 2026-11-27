# Hackathon submission pack

Fill in the two URLs after deploying, then copy each section into the form.

**1. Project name:** Multilingual Legal Assistant

**2. Track:** Track 2 - Legal, Regulatory & Financial Access

**3. Problem statement**
Refugees in Kenya have the legal right to work, but the rules that make it real - Class M permits, KRA PINs, SIM and mobile money registration, written contracts, movement restrictions and how to complain - are written in English legal language and spread across many offices. Many refugees speak Somali, Arabic, French or Kiswahili first, can't afford a lawyer, and don't know where free help exists. They lose jobs, wages and rights because information doesn't reach them in a language they understand.

**4. Proposed solution**
A free, private web app that explains refugee work rights in Kenya in five languages, turns common situations into clear steps, explains confusing documents in plain language, and connects people to free legal aid - grounded only in sourced, dated guides.

**5. Project description**
The user picks their language (English, Kiswahili, Somali, Arabic with right-to-left layout, or French). They choose a situation - such as "My employer did not pay me" or "My work permit is delayed" - and get numbered steps, their rights, and who can help, including the National Legal Aid Service's toll-free number. They can ask questions in their own language: a multilingual search finds the right sourced guides even offline, and with an optional AI key the assistant writes a short cited answer in their language. They can paste a contract or letter to get a plain-language explanation; personal numbers are removed in the browser before anything is sent. Everything can be read aloud using the device's voices. No account is needed and nothing they type is saved.

**6. Main features**
- Full interface in 5 languages, including right-to-left Arabic
- 8 situation guides with step-by-step actions and contacts
- Rights cards with sources; free legal help directory
- Multilingual Q&A over 18 sourced guides (offline search + optional grounded AI)
- Document explainer with automatic removal of personal numbers
- Read-aloud, AI guide translation, privacy by design

**7. Technologies used**
HTML, CSS, JavaScript, React 19, React Router, Vite, Vitest, Web Speech API; optional Groq API (Llama 3.3 70B). Hosted free on Vercel.

**8. AI integration**
- *Grounded multilingual answers:* the question is matched to sourced guides (multilingual BM25 search with a built-in dictionary); only those guides are given to the LLM, which must answer from them, cite them and reply in the user's language. If the question's words are unknown, the AI first extracts English keywords for the search.
- *Document explanation:* pasted text is redacted in the browser (phones, IDs, PINs, emails) and explained against the guides, flagging conflicts such as missing written terms or a fee for the free Class M permit.
- *Guide translation:* one-click translation that keeps official names, laws, amounts and dates unchanged.
- *Responsible design:* situations, rights and contacts are fixed, reviewed content - not generated. The app works without AI; AI output is labelled and the English source is always available. Users supply their own free key, stored only in their browser.

**9. SDG alignment**
- **SDG 8 Decent Work:** helps refugees work legally, get written contracts and be paid fairly.
- **SDG 10 Reduced Inequalities:** removes the language barrier to legal information.
- **SDG 16 Peace, Justice and Strong Institutions:** access to justice through free legal aid and clear complaint routes.

**10. Expected social impact**
Refugees understand and act on their rights in their own language; more of them hold the documents they need, recognise unfair contracts, and reach free legal aid before deadlines pass. Legal aid organisations and community paralegals can use it in outreach in camps and cities at no cost.

**Evaluation benchmarks**
| Benchmark | How the assistant addresses it |
|---|---|
| Credential & skills verification | Guides on qualification recognition and documents; explains what employers will ask for |
| Access & compliance readiness | Step-by-step situations for permits, KRA PIN, SIM/banking, contracts and movement, with sources |
| Practical & market fit | Works offline without AI, on any phone browser; read-aloud for low literacy; document explainer for real contracts |
| Social & SDG impact | 5 languages incl. Somali and Arabic; links to free legal aid; SDG 8/10/16 |
| Sustainability & scalability | No server costs; content in plain data files; tests check every language is complete; easy to add languages |

**11. GitHub repository URL:** `https://github.com/YOUR-USERNAME/multilingual-legal-assistant`

**12. Live application URL:** `https://YOUR-APP.vercel.app`

**13. Brief summary (≈50 words)**
Multilingual Legal Assistant explains refugee work rights in Kenya in English, Kiswahili, Somali, Arabic and French. It turns common problems into clear steps, answers questions from sourced guides, explains contracts after removing personal numbers, reads aloud, and connects users to free legal aid - private, free and grounded in checked sources.

**Honest note for judges:** non-English text is a draft translation not yet reviewed by professional translators; the app labels it on screen.

---

## Demo script (3 minutes)

1. **Problem (20 s):** "Abdi speaks Somali. His employer in Nairobi hasn't paid him for two months. He doesn't know his rights or where to go."
2. **Language (20 s):** open the app → choose **Soomaali** → whole interface switches. Switch to **العربية** to show right-to-left, then back.
3. **Situation (40 s):** "Loo-shaqeeyahaygu ima siin mushaharkii..." → numbered steps, 3-month deadline, free legal aid with the toll-free number → press **Dhageyso** (Listen).
4. **Ask (30 s):** type a question in Kiswahili → cited answer in Kiswahili → open the cited guide's official source.
5. **Explain (40 s):** paste a short contract with a phone number → plain-language explanation; show that the number was removed.
6. **Close (10 s):** no account, nothing saved, works without AI, SDG 8/10/16.

Before presenting: add your Groq key in Settings on the demo laptop, and keep a screen recording as backup.
