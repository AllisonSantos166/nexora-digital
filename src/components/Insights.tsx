import { useEffect, useState } from 'react'

import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

/*
  Vercel's counters are mounted after the page is up, not with it. Their
  scripts are tiny but they run a task of their own, and on a throttled desktop
  profile that task lands inside the load window and costs ~100 ms of blocking
  time — the exact thing this site is measured on. Mounting them once the
  browser is idle keeps the visit counted and the load clean.
*/
export function Insights() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(() => setReady(true), { timeout: 4000 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(() => setReady(true), 2500)
    return () => clearTimeout(id)
  }, [])

  if (!ready) return null
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  )
}
