import { useEffect, useRef } from 'react'

/** Spinning plexus network. Reduced motion renders nothing. */
export function PlexusNetwork({ count = 46 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (rm.matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0
    let running = true
    const nodes = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2
      const radius = 0.25 + Math.random() * 0.2
      return {
        baseAngle: angle,
        radius,
        speed: 0.0004 + Math.random() * 0.0003,
        phase: Math.random() * Math.PI * 2,
      }
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let t = 0
    const tick = () => {
      if (!running) return
      t += 1
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const cx = w / 2
      const cy = h / 2
      ctx.clearRect(0, 0, w, h)
      const pts = nodes.map((n) => {
        const a = n.baseAngle + t * n.speed
        const r = n.radius * Math.min(w, h) + Math.sin(t * 0.01 + n.phase) * 6
        return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }
      })
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d = Math.hypot(dx, dy)
          if (d < 110) {
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(196,162,255,${(1 - d / 110) * 0.35})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
      for (const p of pts) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(216,180,254,0.85)'
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onVis = () => {
      running = !document.hidden
      if (running) raf = requestAnimationFrame(tick)
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [count])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 size-full"
      style={{ pointerEvents: 'none' }}
    />
  )
}