import { contactInfo } from '../content'

/*
  The site has no shop and no server of its own: every request is handed to the
  visitor's WhatsApp (or e-mail) with the text already written. That keeps the
  conversation where the studio actually answers.
*/

export function whatsappUrl(message: string) {
  return `${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`
}

/* Support is the default inbox; sales only gets what is closing a proposal. */
export function mailtoUrl(subject: string, message: string, to: string = contactInfo.supportEmail) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
}

/** Opens the WhatsApp link in a new tab. Called from a click, so it is allowed. */
export function openWhatsApp(message: string) {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
}

/** Blank line helpers: keeps the generated messages tidy. */
export function lines(...parts: Array<string | undefined | null | false>) {
  return parts.filter(Boolean).join('\n')
}
