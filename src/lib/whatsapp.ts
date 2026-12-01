import { contactInfo } from '../content'

/*
  The site has no shop and no server of its own: every request is handed to the
  visitor's WhatsApp (or e-mail) with the text already written. That keeps the
  conversation where the studio actually answers.
*/

export function whatsappUrl(message: string) {
  return `${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`
}

export function mailtoUrl(subject: string, message: string) {
  return `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
}

/** Opens the WhatsApp link in a new tab. Called from a click, so it is allowed. */
export function openWhatsApp(message: string) {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
}

/** Blank line helpers: keeps the generated messages tidy. */
export function lines(...parts: Array<string | undefined | null | false>) {
  return parts.filter(Boolean).join('\n')
}
