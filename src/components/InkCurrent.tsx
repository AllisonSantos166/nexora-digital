"use client"

import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'

/*
  INK CURRENT — the lit pool inside a window. A soft pink core with a violet
  halo sits at the window's lower right, and while the pointer is over the
  window the pool glides to it and brightens. It is the same idea as the fluid
  version, drawn as light instead of liquid: nothing moves at rest, so a page
  full of windows costs no frames.

  WHY A CANVAS. The pool is four stacked radial gradients; on a canvas that is
  one clear plus four fills per frame, and the frame only runs while the pool
  is actually travelling. In CSS it would be four blurred layers per window,
  which is a compositing pass per layer whether or not anything changes.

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
    const p = m[1]
      .split(/[\s,/]+/)
      .filter(Boolean)
      .map(Number)
    if (p.length >= 3 && p.slice(0, 3).every(Number.isFinite)) return [p[0], p[1], p[2]]
  }
  return fallback
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

export interface InkCurrentProps {
  /** The lit centre of the pool. */
  color?: string
  /** The violet that spreads around the core. */
  tint?: string
  /** Overall strength of the pool, 0..100. */
  density?: number
  /** How quickly the pool travels to the pointer, 0..100. */
  speed?: number
  /** How long the travel is stretched out, 0..100. */
  trail?: number
  /** Strength while the pointer is over the window, 0..100. */
  hover?: number
  /** Radius of the pool, in css px (it grows with the window). */
  reach?: number
  className?: string
}

export function InkCurrent({
  color = '#f472b6',
  tint = '#a855f7',
  density = 44,
  speed = 24,
  trail = 60,
  hover = 82,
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
    let core: RGB = [244, 114, 182]
    let halo: RGB = [168, 85, 247]

    // The pool: where it is, where it is headed, and how lit it is (0 rest, 1
    // pointer over it).
    const pool = { x: 0, y: 0, tx: 0, ty: 0, energy: 0 }
    let raf = 0
    let last = 0
    let active = false

    const anchor = () => ({ x: w * 0.78, y: h * 0.68 })

    const blob = (x: number, y: number, radius: number, alpha: number, c: RGB) => {
      if (radius <= 0 || alpha <= 0.001) return
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
      g.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${alpha})`)
      g.addColorStop(0.25, `rgba(${c[0]},${c[1]},${c[2]},${alpha * 0.82})`)
      g.addColorStop(0.55, `rgba(${c[0]},${c[1]},${c[2]},${alpha * 0.42})`)
      g.addColorStop(0.8, `rgba(${c[0]},${c[1]},${c[2]},${alpha * 0.14})`)
      g.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`)
      ctx.fillStyle = g
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
    }

    const paint = () => {
      const L = live.current
      const gain = clamp(L.density, 0, 100) / 55
      // Small windows get a softer pool, or the glow swallows the text.
      const quiet = clamp(Math.min(w, h) / 340, 0.55, 1)
      const R = Math.max(90, Math.min(L.reach * 2.8, Math.min(w, h) * 1.15, 520))
      // The pool is a rim light, not a lamp: at full strength it sat on top
      // of the text on a phone at high brightness. 0.7 keeps the glow and
      // lets the window be read on any screen.
      const power = 1.05 + 0.45 * pool.energy
      const k = power * gain * quiet * 0.7
      const ember: RGB = [
        Math.min(255, core[0] + (255 - core[0]) * 0.45),
        Math.min(255, core[1] + (255 - core[1]) * 0.55),
        Math.min(255, core[2] + (255 - core[2]) * 0.4),
      ]

      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      blob(pool.x - R * 0.38, pool.y - R * 0.32, R * 1.2, 0.08 * k, halo)
      blob(pool.x, pool.y, R * 0.8, 0.17 * k, halo)
      blob(pool.x + R * 0.05, pool.y + R * 0.03, R * 0.48, 0.33 * k, core)
      blob(pool.x + R * 0.07, pool.y + R * 0.05, R * 0.2, 0.08 * k, ember)
      ctx.globalCompositeOperation = 'source-over'
    }

    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const frame = (now: number) => {
      raf = 0
      if (!last) last = now
      const elapsed = now - last
      if (elapsed < FRAME_MS) {
        raf = requestAnimationFrame(frame)
        return
      }
      const dt = clamp(elapsed / 1000, 0.001, 0.1)
      last = now
      const L = live.current
      const rate = (1.2 + clamp(L.speed, 0, 100) * 0.16) / (0.55 + clamp(L.trail, 0, 100) / 70)
      const t = 1 - Math.exp(-dt * rate)
      const target = active ? Math.max(0.35, clamp(L.hover, 0, 100) / 100) : 0

      pool.x += (pool.tx - pool.x) * t
      pool.y += (pool.ty - pool.y) * t
      pool.energy += (target - pool.energy) * t
      paint()

      const settled =
        Math.abs(pool.tx - pool.x) < 0.4 &&
        Math.abs(pool.ty - pool.y) < 0.4 &&
        Math.abs(target - pool.energy) < 0.004
      if (settled) {
        last = 0
        return
      }
      raf = requestAnimationFrame(frame)
    }

    const run = () => {
      if (raf || reduce) return
      last = 0
      raf = requestAnimationFrame(frame)
    }

    const toAnchor = () => {
      const a = anchor()
      pool.tx = a.x
      pool.ty = a.y
    }

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1)
      w = Math.max(1, el.clientWidth)
      h = Math.max(1, el.clientHeight)
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      core = parseRGB(live.current.color, [244, 114, 182])
      halo = parseRGB(live.current.tint, [168, 85, 247])
      if (!active) {
        toAnchor()
        pool.x = pool.tx
        pool.y = pool.ty
        pool.energy = 0
      }
      paint()
    }

    // The box is measured on entering the card and on scroll, not inside a
    // mouse move: reading it there makes the browser flush layout mid-gesture
    // (Lighthouse's forced reflow).
    const box = { left: 0, top: 0 }
    const measure = () => {
      const r = el.getBoundingClientRect()
      box.left = r.left
      box.top = r.top
    }

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      active = true
      measure()
      pool.tx = e.clientX - box.left
      pool.ty = e.clientY - box.top
      run()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      active = true
      pool.tx = e.clientX - box.left
      pool.ty = e.clientY - box.top
      run()
    }

    let scrollRaf = 0
    const onScroll = () => {
      if (!active || scrollRaf) return
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0
        measure()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const onLeave = () => {
      active = false
      toAnchor()
      run()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    if (livePointer) {
      host.addEventListener('pointerenter', onEnter, { passive: true })
      host.addEventListener('pointermove', onMove, { passive: true })
      host.addEventListener('pointerleave', onLeave, { passive: true })
    }

    return () => {
      stop()
      ro.disconnect()
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
      window.removeEventListener('scroll', onScroll)
      host.removeEventListener('pointerenter', onEnter)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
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
