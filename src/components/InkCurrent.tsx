"use client"

import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'

/*
  INK CURRENT — a restrained version of the fluid look, for the windows: a very
  low wash of violet ink inside the card that the pointer pushes around while
  it is over the card, then settles back to the wash when it leaves.

  WHY IT IS SMALL. A fluid simulation per card is a frame budget per card, and
  the site can show a dozen windows at once. So the ink is a 2D canvas that
  only animates while a mouse is actually moving inside that card: the trail
  is the same fade-and-draw trick as the background, the pointer is the only
  input, and when the pointer stops the current cools down, the canvas clears
  and the static wash is painted back once. Idle cost per card is zero, and
  phones (no hover) only ever get the wash.

  It sits at -z-10 inside the card's own stacking context: above the card's
  background, below its text, and it never takes a click (`pointer-events-none`).
*/

const FRAME_MS = 33

type RGB = [number, number, number]

function parseRGB(input: string | undefined, fallback: RGB): RGB {
  const s = (input ?? '').trim().toLowerCase()
  if (s[0] === '#') {
    let h = s.slice(1)
    if (h.length === 3) h = h.replace(/./g, (c) => c + c)
    if (/^[0-9a-f]{6}$/.test(h)) {
      const n = parseInt(h, 16)
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    }
    return fallback
  }
  const m = s.match(/^rgba?\(([^)]+)\)$/)
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number)
    if (p.length >= 3 && p.slice(0, 3).every(Number.isFinite)) return [p[0], p[1], p[2]]
  }
  return fallback
}

export interface InkCurrentProps {
  /** The ink itself: dark violet, so the wash stays under the text. */
  color?: string
  /** The lit side of the current, used where the pointer pushes hardest. */
  tint?: string
  /** How much ink is pushed per move, 0..100. */
  density?: number
  /** Drift of the current under the pointer, 0..100. */
  speed?: number
  /** How long the trail holds, 0..100. */
  trail?: number
  /** Strength at the pointer, 0..100. */
  hover?: number
  /** Radius of the pointer's push, in css px. */
  reach?: number
  className?: string
}

export function InkCurrent({
  color = '#2d003c',
  tint = '#7c3aed',
  density = 48,
  speed = 24,
  trail = 60,
  hover = 92,
  reach = 112,
  className,
}: InkCurrentProps) {
  const canvas = useRef<HTMLCanvasElement>(null)

  const live = useRef({ color, tint, density, speed, trail, hover, reach })
  live.current = { color, tint, density, speed, trail, hover, reach }

  useEffect(() => {
    const el = canvas.current
    const host = el?.parentElement
    if (!el || !host) return
    const ctx = el.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduce =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine =
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const livePointer = fine && !reduce

    let w = 1
    let h = 1
    let ink: RGB = [45, 0, 60]
    let light: RGB = [124, 58, 237]

    const blob = (x: number, y: number, radius: number, alpha: number, c: RGB) => {
      if (radius <= 0 || alpha <= 0.001) return
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${alpha})`)
      g.addColorStop(0.5, `rgba(${c[0]},${c[1]},${c[2]},${alpha * 0.45})`)
      g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`)
      ctx.fillStyle = g
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    }

    // The resting state: two soft pools of ink, low enough to read as light on
    // the surface rather than as a picture.
    const wash = () => {
      ctx.globalCompositeOperation = 'lighter'
      const scale = Math.min(w, h)
      blob(w * 0.12, h * 0.95, scale * 0.95, 0.1, ink)
      blob(w * 0.9, h * 0.08, scale * 0.8, 0.07, light)
      ctx.globalCompositeOperation = 'source-over'
    }

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1)
      w = Math.max(1, el.clientWidth)
      h = Math.max(1, el.clientHeight)
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ink = parseRGB(live.current.color, [45, 0, 60])
      light = parseRGB(live.current.tint, [124, 58, 237])
      wash()
    }

    const ptr = { x: 0, y: 0 }
    let heat = 0
    let raf = 0
    let last = 0

    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const frame = (now: number) => {
      if (!last) last = now
      const elapsed = now - last
      if (elapsed < FRAME_MS) {
        raf = requestAnimationFrame(frame)
        return
      }
      const dt = Math.min(0.06, elapsed / 1000)
      last = now
      const L = live.current
      // Heat decays on its own, so a pointer resting still lets the ink settle
      // instead of burning a hole in the card.
      heat = Math.max(0, heat - dt * (0.9 + (100 - Math.min(100, L.speed)) * 0.012))

      const fade = 0.03 + (1 - Math.max(0, Math.min(100, L.trail)) / 100) * 0.11
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = `rgba(0,0,0,${Math.min(0.6, fade * Math.min(2, dt * 30))})`
      ctx.fillRect(0, 0, w, h)

      if (heat > 0.02) {
        ctx.globalCompositeOperation = 'lighter'
        const radius = Math.max(24, L.reach) * (0.55 + 0.45 * heat)
        const strength = (Math.min(100, L.hover) / 100) * 0.16 * heat
        const wobble = Math.sin(now * 0.0016) * Math.min(28, L.reach * 0.25)
        const drift = Math.cos(now * 0.0011) * Math.min(20, L.reach * 0.18)
        blob(ptr.x + wobble, ptr.y - drift, radius, strength, light)
        blob(ptr.x - wobble * 0.6, ptr.y + drift, radius * 0.8, strength * 0.75, ink)
        raf = requestAnimationFrame(frame)
        return
      }

      // Cooled down: back to the resting wash, and the loop ends here.
      stop()
      ctx.clearRect(0, 0, w, h)
      wash()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      ptr.x = e.clientX - r.left
      ptr.y = e.clientY - r.top
      const L = live.current
      heat = Math.min(1.6, heat + (Math.min(100, L.density) / 100) * 0.35)
      if (!raf) {
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    if (livePointer) host.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      stop()
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={cx('pointer-events-none absolute inset-0 -z-10 h-full w-full [mix-blend-mode:screen]', className)}
    />
  )
}
