import { MessageCircle } from 'lucide-react'

import { cx } from '../lib/cx'
import { whatsappUrl } from '../lib/whatsapp'

const message = 'Olá! Gostaria de falar com a Inovavexa Studio sobre um projeto de site para a minha empresa.'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Inovavexa Studio no WhatsApp"
      className={cx(
        'fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-[14px] font-medium text-white shadow-[0_12px_30px_-10px_rgb(37_211_102/0.7)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:bottom-6 sm:right-6',
      )}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}