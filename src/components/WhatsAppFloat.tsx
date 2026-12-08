import { MessageCircle } from 'lucide-react'

import { cx } from '../lib/cx'
import { contact } from '../content'
import { whatsappUrl } from '../lib/whatsapp'

/*
  A floating shortcut from sm upwards. On a phone it is not rendered: a fixed
  pill always sits over a line of the text column at 390px, so the phone keeps
  the same shortcut inside the menu, which opens over the page instead.
*/
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(contact.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Inovavexa Studio no WhatsApp"
      className={cx(
        'fixed bottom-5 right-5 z-50 hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-[14px] font-medium text-white shadow-[0_12px_30px_-10px_rgb(37_211_102/0.7)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:bottom-6 sm:right-6 sm:inline-flex',
      )}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      <span>WhatsApp</span>
    </a>
  )
}
