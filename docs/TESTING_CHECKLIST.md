# Testing checklist

Tick each item on the **live** site before submitting.

## Automated
- [ ] `npm test` → 34 passed
- [ ] `npm run build` succeeds

## Languages
- [ ] First visit shows the language picker; choosing **Kiswahili** switches the whole interface and hides the picker
- [ ] A "draft translation" notice shows for every language except English
- [ ] **العربية** switches the page to right-to-left; English, Kiswahili, Somali and French stay left-to-right
- [ ] Refresh → the chosen language is kept

## Situations, rights, help
- [ ] Each of the 8 situations opens with numbered steps, "Who can help" and guide links
- [ ] "Listen" reads the text aloud, or says your device has no voice for that language
- [ ] My rights shows 8 cards, each with a Sources link
- [ ] Free help shows 8 organisations; the NLAS call button dials 0800 720 640 on a phone

## Ask (no key)
- [ ] Kiswahili: "Mwajiri wangu hajanilipa" → first guide is "Unpaid pay or unfair dismissal"
- [ ] Arabic suggestion about a SIM card → "Payments, mobile money and banking" guide
- [ ] Unrelated question (e.g. weather) → "couldn't find checked information" + legal aid suggestion

## With a Groq key (Settings)
- [ ] Ask in French → AI answer in French with clickable guide citations
- [ ] Explain a document: paste a contract containing a phone number → explanation; the phone number is not sent
- [ ] Guides → open one → Translate → translated text with an "AI translated" warning; "Show English" restores it
- [ ] Wrong key → warning and matching guides still shown

## Privacy
- [ ] Settings → "Delete my settings" removes the key
- [ ] Refresh the Ask page → the previous conversation is gone (nothing saved)

## General
- [ ] Mobile (390px) in Arabic, Somali and French: menu works, no sideways scrolling
- [ ] Unknown URL → "Page not found"; refreshing any page on the live site works
