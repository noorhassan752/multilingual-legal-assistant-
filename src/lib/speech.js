/** Read text aloud with the device's built-in voices (free, works offline). Not every device has every language. */

export function pickVoice(voices, lang) {
  const list = Array.isArray(voices) ? voices : []
  const exact = list.find((v) => String(v.lang || '').toLowerCase().startsWith(`${lang}-`) || String(v.lang || '').toLowerCase() === lang)
  return exact || null
}

export function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function'
}

/** Returns true if speaking started, false if there is no voice for this language. */
export function speak(text, lang, onEnd) {
  if (!canSpeak()) return false
  const voice = pickVoice(window.speechSynthesis.getVoices(), lang)
  if (!voice) return false
  window.speechSynthesis.cancel()
  const u = new window.SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice.lang
  u.rate = 0.95
  u.onend = onEnd
  u.onerror = onEnd
  window.speechSynthesis.speak(u)
  return true
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel()
}
