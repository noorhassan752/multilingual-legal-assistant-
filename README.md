# Multilingual Legal Assistant

**Simple, sourced answers about work rights for refugees in Kenya - in English, Kiswahili, Somali, Arabic and French.**
PLP x ILO Mini Hackathon 2026 - **Track 2: Legal, Regulatory & Financial Access** (SDG 8, 10, 16)

Refugees in Kenya have the right to work, but the rules (Class M permits, KRA PINs, SIM registration, contracts, movement, complaints) are written in English legal language and spread across many offices. This assistant explains them in the user's own language, tells them what to do step by step, and points them to free legal help.

Built with **HTML, CSS, JavaScript and React** only. No backend, no database, no account. Questions and documents are never saved.

> General information based on Kenyan rules checked on **26 November 2026** - not legal advice.

## Features

- **5 languages for the whole interface**, including **right-to-left Arabic**. The language is guessed from the browser and can be changed at any time.
- **8 common situations** with plain-language steps, in every language: working legally, permit delayed/refused, waiting for refugee status, unpaid pay or dismissal, job offers and contracts, KRA PIN and tax, SIM/mobile money/bank, and jobs in another town.
- **My rights**: 8 short rights facts, each linked to its sources.
- **Free help directory**: National Legal Aid Service (toll-free number), Refugee Consortium of Kenya, Kituo Cha Sheria, UNHCR Kenya Help, DRS, Immigration, KRA, the county labour office.
- **Ask**: multilingual search over 18 sourced guides works **offline and without a key** - questions in Kiswahili, Somali, Arabic or French are matched using a built-in multilingual dictionary. With the user's own free Groq API key, an AI writes a short answer **in the user's language**, citing the guides. If the words are unknown, the AI first turns the question into English keywords. If AI fails, the guides are shown instead.
- **Explain a document**: paste a letter, contract or notice. **Phone numbers, long numbers (ID, permit, account), KRA PINs and emails are removed in the browser before anything is sent.** With a key, the AI explains it in plain language; without one, the matching guides and a contract checklist are shown.
- **Listen**: reads situations, rights and answers aloud with the device's built-in voices (free, offline). If the device has no voice for the language, it says so.
- **Guides**: 18 detailed English guides with sources and review dates, with one-click AI translation into the chosen language.

## Tech

| Part | Technology |
|---|---|
| UI | React 19 + React Router, plain CSS (`src/styles.css`) |
| Build / tests | Vite / Vitest |
| Storage | Browser localStorage (language and optional key only) |
| Voice | Web Speech API (device voices) |
| AI (optional) | Groq API (Llama 3.3 70B) called from the browser with the user's own key |
| Hosting | Vercel or Netlify (free) |

## Project structure

```
multilingual-legal-assistant/
├── index.html
├── src/
│   ├── main.jsx  App.jsx  styles.css
│   ├── i18n/ui.js          interface text in 5 languages
│   ├── components/         Layout.jsx, ui.jsx
│   ├── pages/              Home, Situation, Rights (+ Help), Ask, Explain, Guides (+ Guide), Settings
│   ├── lib/                search.js (multilingual BM25), assistant.js, privacy.js, speech.js, settings.jsx, format.js
│   └── data/               guides.js (sourced knowledge base), situations.js, rights.js (rights + contacts)
├── tests/logic.test.js     34 unit tests
├── public/                 favicon.svg, _redirects (Netlify)
├── vercel.json  docs/  package.json  vite.config.js  .gitignore  LICENSE  README.md
```

## Run locally

Prerequisite: Node.js 20 or newer.

```bash
npm install
npm run dev        # open http://localhost:5173
npm test           # run the 34 unit tests
npm run build      # production build into dist/
```

## Deploy

See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**: push to GitHub, then import the repo on Vercel. No environment variables are needed.

## Keeping content current

- Interface text: `src/i18n/ui.js`. Situations: `src/data/situations.js`. Rights and contacts: `src/data/rights.js`. Guides and sources: `src/data/guides.js`.
- `npm test` checks that every language has every key and every step, and that every link points to a real guide and contact.

## Limitations

- **Translations are drafts.** The Kiswahili, Somali, Arabic and French text was written for this prototype and has not yet been reviewed by professional translators or native-speaker legal experts. The app says so on screen. Review them before real-world use.
- Guides are in English; reading one in another language needs AI translation (and a key). AI output can contain mistakes; the English text is the reference.
- The AI key is visible to anyone using that browser. Don't add it on shared computers.
- Read-aloud depends on the voices installed on the device; Somali and Kiswahili voices are often missing.
- General information only. It does not replace a lawyer or legal aid organisation.

## License

MIT - see [LICENSE](LICENSE).
