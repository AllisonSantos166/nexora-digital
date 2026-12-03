import { track } from '@vercel/analytics'

/*
  Vercel's counter arrives after the page is idle (see Insights), so an event
  fired before it lands waits in the queue the package writes while the
  script is not there yet, and is sent when it is. `track` never throws into
  the page: a visit without analytics (a local build, a preview) is simply
  not counted.
*/
export function counts(name: string, data?: Record<string, string | number | boolean>) {
  try {
    track(name, data)
  } catch {
    // No analytics on this origin: the event is dropped, never the page.
  }
}
