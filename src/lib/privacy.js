/**
 * Removes personal numbers before a document is sent to the AI: email addresses, phone numbers,
 * and any long number (ID, permit, PIN, account). KRA PINs look like A123456789B and are removed too.
 */
export const REDACTED = '[removed]'
const DATE = /^\d{4}-\d{2}-\d{2}$|^\d{1,2}-\d{1,2}-\d{2,4}$/

export function redact(text) {
  return String(text || '')
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, REDACTED) // emails
    .replace(/\b[A-Z]\d{9}[A-Z]\b/g, REDACTED) // KRA PIN format
    .replace(/(\+?\d[\d\s-]{5,}\d)/g, (m) => (DATE.test(m.trim()) || m.replace(/\D/g, '').length < 6 ? m : REDACTED)) // phones and long numbers, not dates
}

export function countRedactions(text) {
  return (redact(text).match(/\[removed\]/g) || []).length
}
