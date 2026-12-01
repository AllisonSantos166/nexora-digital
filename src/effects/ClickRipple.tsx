import { useEffect } from 'react'

/** Global click ripple. Works on touch and pointer. */
export function ClickRipple() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      if (!t) return
      const ripple = document.createElement('span')
      const size = 120
      ripple.style.width = ripple.style.height = `${size}px`
      ripple.style.left = `${e.clientX - size / 2}px`
      ripple.style.top = `${e.clientY - size / 2}px`
      ripple.className =
        'pointer-events-none fixed z-[70] rounded-full bg-violet-2/30 animate-ping'
      document.body.appendChild(ripple)
      window.setTimeout(() => ripple.remove(), 600)
    }
    document.addEventListener('click', handler, { passive: true })
    return () => document.removeEventListener('click', handler)
  }, [])
  return null
}