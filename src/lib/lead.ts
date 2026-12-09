import type { ContactInput, QuoteInput } from './validate'
import type { LeadKind } from './leadMail'

/*
  A copy of the request goes to the studio's inbox, so a visitor who does not
  confirm the WhatsApp message still reaches someone. The copy never blocks the
  WhatsApp window and never throws: if the route is off (no destination
  configured) or the network fails, the page works exactly as before.
*/

export type Lead = { kind: LeadKind; page?: string; topicLabel?: string; segmentLabel?: string } & Partial<QuoteInput & ContactInput>

export function sendLead(lead: Lead) {
  try {
    const body = JSON.stringify({
      ...lead,
      page: lead.page ?? (typeof location !== 'undefined' ? location.pathname : '/'),
      website: '',
    })
    // `sendBeacon` survives the tab leaving for WhatsApp; `fetch` is the fallback.
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      navigator.sendBeacon('/api/lead', new Blob([body], { type: 'application/json' }))
      return
    }
    void fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {})
  } catch {
    // The WhatsApp message already carries everything: nothing to recover here.
  }
}
