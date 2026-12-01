import { useEffect, useRef, useState } from 'react'

/** Large gradient wordmark; a disc around the cursor reveals a dotted outline. Desktop only. */
export function VectorWordmark({ text = 'INOVAVEXA' }: { text?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(mq.matches && !rm.matches)
    update()
    mq.addEventListener('change', update)
    rm.addEventListener('change', update)
    return () => {
      mq.removeEventListener('change', update)
      rm.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    if (!el) return
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    let raf = 0
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
    }
    const tick = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      raf = requestAnimationFrame(tick)
    }
    el.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      el.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  return (
    <div
      ref={ref}
      className="relative select-none text-center"
      style={{ ['--mx' as string]: '50%', ['--my' as string]: '50%' }}
    >
      <span
        className="block bg-gradient-to-r from-violet-1 via-violet-2 to-violet-3 bg-clip-text text-[clamp(40px,12vw,140px)] font-semibold leading-none tracking-[-0.04em] text-transparent"
        aria-hidden
      >
        {text}
      </span>
      {enabled && (
        <span
          className="pointer-events-none absolute inset-0 block text-[clamp(40px,12vw,140px)] font-semibold leading-none tracking-[-0.04em] text-violet-3"
          style={{
            WebkitMaskImage: 'radial-gradient(circle 90px at var(--mx) var(--my), black 60%, transparent 100%)',
            maskImage: 'radial-gradient(circle 90px at var(--mx) var(--my), black 60%, transparent 100%)',
            fontFamily: 'inherit',
            backgroundImage: 'none',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(216,180,254,0.9)',
            textShadow: 'none',
          }}
          aria-hidden
        >
          {text}
        </span>
      )}
      <span className="sr-only">{text}</span>
    </div>
  )
}