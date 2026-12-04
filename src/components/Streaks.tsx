import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'
import { useReducedMotion } from '../lib/useReducedMotion'

/*
  Violet light streaks behind the proof cards: thin curves drawn on a canvas
  that pinch together in the middle like light pulled through a lens. They sway
  slowly while on screen; with reduced motion they are drawn once and held
  still. The gradients are cached per size, the frame rate is capped and the
  loop stops when the band scrolls out of view — this is decoration, so it
  stays cheap.
*/
type Line = { offset: number; hue: number; light: number; alpha: number; width: number; phase: number; speed: number }

const COUNT = 44
const FRAME_MS = 50

function makeLines(count: number, seed = 7): Line[] {
  let s = seed
  const rand = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  return Array.from({ length: count }, () => {
    const r = rand() * 2 - 1
    return {
      offset: Math.sign(r) * Math.pow(Math.abs(r), 0.8),
      hue: 258 + rand() * 32,
      light: 48 + rand() * 26,
      alpha: 0.16 + rand() * 0.5,
      width: 0.4 + rand() * 1.3,
      phase: rand() * Math.PI * 2,
      speed: 0.2 + rand() * 0.5,
    }
  })
}

export function Streaks({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    const lines = makeLines(COUNT)
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let last = 0
    let grads: CanvasGradient[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = el.clientWidth
      h = el.clientHeight
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // One gradient per line, reused every frame.
      grads = lines.map((l) => {
        const a = l.alpha * intensity
        const g = ctx.createLinearGradient(0, 0, w, 0)
        g.addColorStop(0, `hsla(${l.hue},95%,${l.light}%,0)`)
        g.addColorStop(0.25, `hsla(${l.hue},95%,${l.light}%,${a * 0.5})`)
        g.addColorStop(0.5, `hsla(${l.hue + 8},95%,${l.light + 15}%,${a})`)
        g.addColorStop(0.75, `hsla(${l.hue},95%,${l.light}%,${a * 0.5})`)
        g.addColorStop(1, `hsla(${l.hue},95%,${l.light}%,0)`)
        return g
      })
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      const cx = w / 2
      const cy = h / 2
      lines.forEach((l, i) => {
        ctx.strokeStyle = grads[i]
        ctx.lineWidth = l.width
        ctx.beginPath()
        const sway = Math.sin(t * 0.0004 * l.speed + l.phase) * 0.06
        for (let k = 0; k <= 32; k++) {
          const x = (k / 32) * w
          const d = Math.abs(x - cx) / cx
          const spread = 0.16 + 0.84 * Math.pow(d, 1.4)
          const y = cy + (l.offset + sway * d) * (h / 2) * spread
          if (k === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      })
      ctx.globalCompositeOperation = 'source-over'
    }

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || t - last < FRAME_MS) return
      last = t
      draw(t)
    }

    resize()
    draw(0)
    const ro = new ResizeObserver(() => {
      resize()
      draw(performance.now())
    })
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(el)
    if (!reduce) raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [reduce, intensity])

  return <canvas ref={canvas} className={cx('pointer-events-none block h-full w-full', className)} aria-hidden />
}
