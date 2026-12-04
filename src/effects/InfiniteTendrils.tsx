"use client"

import type { CSSProperties } from 'react'
import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'

/*
  INFINITE TENDRILS — the page background: two currents, pink and violet, drawn
  as a few hundred hair-thin filaments that follow a flow field and fade behind
  themselves, so each one leaves a long curling tail.

  WHY 2D CANVAS AND NOT WEBGL. This layer is the wallpaper of every page. A
  shader that fails to compile, a float texture the driver refuses or a lost
  context would leave a dead rectangle behind the whole site, and a background
  is not worth that risk. Trails are the one thing a 2D canvas does natively:
  erase a slice of the previous frame with `destination-out`, draw the new
  segment on top, and the streak is kept for free.

  THE FIELD CURLS, IT DOES NOT BLOW. The direction comes from the curl of a
  scalar potential made of three travelling sines — divergence-free, so
  filaments spiral and loop instead of draining into a point or piling up in a
  corner. The pointer only bends the current near itself: it pushes particles
  sideways and a little away, within `reach` pixels, so the page answers the
  cursor without becoming an interaction.

  THE TWO COLOURS ARE THE SITE'S. The pink and violet streams are interleaved
  rather than layered, so the band reads as one current lit at two temperatures
  instead of two separate effects.

  COST. One fixed canvas, no DOM, capped resolution and frame rate, and it
  stops completely when the tab is hidden or the visitor asked for less motion
  (one still frame is drawn instead). Phones get fewer filaments.
*/

/*
  COST ON A BIG SCREEN. The wallpaper is one canvas covering the viewport, and
  every frame erases it and lays four strokes over it, so its price grows with
  the number of device pixels, not with the number of filaments. The backing
  store is capped at MAX_PIXELS and let to stretch to the element: on a 2560px
  monitor that is a third of the fill rate of a 1:1 canvas, and a blurred
  filament cannot show the difference. The frame budget is 25 fps, which a slow
  current reads as the same motion.
*/
const MAX_DPR = 1
const MAX_PIXELS = 1_300_000
const FRAME_MS = 40
const MAX_FRAME_MS = 90
const WARM_STEPS = 30
const WARM_CHUNK = 4
const REF_AREA = 1440 * 900
const SAMPLE = 1.6 // curl sampling offset, css px

type RGB = [number, number, number]

type Strand = {
  x: number
  y: number
  /** Previous position: the segment drawn this frame ends here. */
  px: number
  py: number
  stream: 0 | 1
  /** Brighter, slightly wider filament, for depth in the field. */
  core: boolean
  life: number
  maxLife: number
}

/** Hex or rgb(); anything else falls back, so a typo can never blank the field. */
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

export interface InfiniteTendrilsProps {
  /** The two stream colours, in the order they are interleaved. */
  colors?: [string, string]
  /** Filaments at 1440x900; scaled by area, and floored so phones still glow. */
  density?: number
  /** How fast a filament travels, roughly 0 (still) to 60. */
  speed?: number
  /** How long a tail survives, 0 (short) to 100 (long). */
  trail?: number
  /** Radius the pointer bends the current, in css px. */
  reach?: number
  /** Overall strength, 0..1. */
  opacity?: number
  className?: string
  style?: CSSProperties
}

export default function InfiniteTendrils({
        colors = ['#f472b6', '#a855f7'],
  density = 720,
  speed = 24,
  trail = 60,
  reach = 170,
  opacity = 1,
  className,
  style,
}: InfiniteTendrilsProps) {
  const canvas = useRef<HTMLCanvasElement>(null)

  // The dials are read from a ref inside the loop: changing one re-renders the
  // component but never tears down the canvas or restarts the field.
  const live = useRef({ colors, density, speed, trail, reach, opacity })
  live.current = { colors, density, speed, trail, reach, opacity }

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduce =
      typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine =
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(hover: hover) and (pointer: fine)').matches

    let w = 1
    let h = 1
    let strands: Strand[] = []
    let palette: RGB[] = []

    // The curl potential. Three travelling waves at different pitches, so the
    // resulting current never repeats across the viewport. The pitches are set
    // so a filament turns within a few hundred pixels: any lower and the field
    // reads as rain falling in one direction.
    const potential = (x: number, y: number, t: number) =>
      Math.sin(x * 0.0062 + t * 0.21) +
      Math.sin(y * 0.0079 - t * 0.16) +
      Math.sin((x + y) * 0.0037 + t * 0.1)

    const seed = () => {
      const area = (w * h) / REF_AREA
      const count = Math.max(260, Math.round(live.current.density * Math.min(1.4, area)))
      strands = new Array<Strand>(count)
      for (let i = 0; i < count; i += 1) {
        const x = Math.random() * w
        const y = Math.random() * h
        strands[i] = {
          x,
          y,
          px: x,
          py: y,
          stream: (i % 2) as 0 | 1,
          core: i % 6 === 0,
          life: Math.random() * 4,
          maxLife: 4 + Math.random() * 6,
        }
      }
    }

    const respawn = (s: Strand) => {
      s.x = Math.random() * w
      s.y = Math.random() * h
      s.px = s.x
      s.py = s.y
      s.life = 0
      s.maxLife = 4 + Math.random() * 6
    }

    // One eased pointer: raw position is stored on move, and the shove it
    // applies is a function of distance, so nothing is remembered frame to
    // frame and a tab switch cannot leave a stale push behind.
    const ptr = { x: -1e4, y: -1e4, on: false }

    // The box is measured when the canvas is built and when the page scrolls,
    // never inside a mouse move: reading it there makes the browser flush
    // layout mid-gesture (Lighthouse's forced reflow).
    const box = { left: 0, top: 0 }
    const measure = () => {
      const r = el.getBoundingClientRect()
      box.left = r.left
      box.top = r.top
    }
    let scrollRaf = 0
    const onScroll = () => {
      if (scrollRaf) return
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0
        measure()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    let clock = 0
    const step = (dt: number) => {
      clock += dt
      const L = live.current
      const velocity = 14 + Math.max(0, L.speed) * 1.6
      const reachSq = Math.max(1, L.reach) ** 2
      for (let i = 0; i < strands.length; i += 1) {
        const s = strands[i]
        // Curl of the potential: (dP/dy, -dP/dx), normalised then scaled.
        const dy = potential(s.x, s.y + SAMPLE, clock) - potential(s.x, s.y - SAMPLE, clock)
        const dx = potential(s.x + SAMPLE, s.y, clock) - potential(s.x - SAMPLE, s.y, clock)
        let vx = dy
        let vy = -dx
        const len = Math.hypot(vx, vy) || 1
        vx = (vx / len) * velocity
        vy = (vy / len) * velocity

        if (ptr.on) {
          const ox = s.x - ptr.x
          const oy = s.y - ptr.y
          const d2 = ox * ox + oy * oy
          if (d2 < reachSq && d2 > 0.01) {
            const d = Math.sqrt(d2)
            const push = (1 - d / Math.max(1, L.reach)) * velocity * 3.2
            // A quarter turn (so the filament is carried around the pointer)
            // plus a little outward drift, which opens a gap under the cursor.
            vx += (-oy / d) * push + (ox / d) * push * 0.5
            vy += (ox / d) * push + (oy / d) * push * 0.5
          }
        }

        s.px = s.x
        s.py = s.y
        s.x += vx * dt
        s.y += vy * dt
        s.life += dt

        if (s.x < -80 || s.x > w + 80 || s.y < -80 || s.y > h + 80 || s.life > s.maxLife) {
          respawn(s)
        }
      }
    }

    /**
     * One paint. `erase` undefined fades the previous frame by the amount the
     * Trail dial asks for; 0 keeps it, which is how the field is warmed up so
     * the page never opens on an empty sky.
     */
    const paint = (erase?: number) => {
      const L = live.current
      const strength = Math.max(0, Math.min(1, L.opacity))
      const amount = erase ?? 0.014 + (1 - Math.max(0, Math.min(100, L.trail)) / 100) * 0.14

      if (amount > 0) {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.fillStyle = `rgba(0,0,0,${amount})`
        ctx.fillRect(0, 0, w, h)
      }

      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      for (let pass = 0; pass < 4; pass += 1) {
        const stream = (pass % 2) as 0 | 1
        const core = pass >= 2
        const c = palette[stream] ?? [168, 85, 247]
        const alpha = (core ? 0.44 : 0.3) * strength
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`
        ctx.lineWidth = core ? 1.5 : 1
        ctx.beginPath()
        for (let i = 0; i < strands.length; i += 1) {
          const s = strands[i]
          if (s.stream !== stream || s.core !== core) continue
          ctx.moveTo(s.px, s.py)
          ctx.lineTo(s.x, s.y)
        }
        ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    // Fill the frame before the first visible paint: 30 simulated steps with
    // no fade, so the field appears already formed instead of growing in.
    // They run a few per frame: 30 steps in one task is a long task on a
    // slow phone, and totals blocking time while the page is still loading.
    let warm = WARM_STEPS
    const warmChunk = () => {
      const n = Math.min(WARM_CHUNK, warm)
      for (let i = 0; i < n; i += 1) {
        step(1 / 30)
        paint(0)
      }
      warm -= n
    }

    const build = () => {
      const nextW = Math.max(1, el.clientWidth)
      const nextH = Math.max(1, el.clientHeight)
      const dense = Math.min(MAX_DPR, window.devicePixelRatio || 1)
      const dpr = Math.min(dense, Math.sqrt(MAX_PIXELS / (nextW * nextH)))
      const had = strands.length > 0 && w > 1 && h > 1
      // A viewport that changes while the visitor scrolls — a phone's address
      // bar, a rotation — used to reseed the whole field, so the background
      // visibly jumped and came back. The frame is carried over and scaled
      // instead; only the first build seeds.
      let carried: HTMLCanvasElement | null = null
      if (had && (Math.round(w * dpr) !== el.width || Math.round(h * dpr) !== el.height)) {
        carried = document.createElement('canvas')
        carried.width = el.width
        carried.height = el.height
        carried.getContext('2d')?.drawImage(el, 0, 0)
      }
      const oldW = w
      const oldH = h
      w = nextW
      h = nextH
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      palette = live.current.colors.map((c) => parseRGB(c, [168, 85, 247]))
      measure()
      if (!had) {
        seed()
        warm = WARM_STEPS
        warmChunk()
        return
      }
      if (carried) {
        // Device pixels, drawn before the css transform is used again.
        ctx.save()
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.drawImage(carried, 0, 0, carried.width, carried.height, 0, 0, el.width, el.height)
        ctx.restore()
      }
      for (let i = 0; i < strands.length; i += 1) {
        const s = strands[i]
        s.x *= w / oldW
        s.y *= h / oldH
        s.px = s.x
        s.py = s.y
      }
    }

    let raf = 0
    let last = 0
    let running = true
    let gap = FRAME_MS

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!last) last = now
      const elapsed = now - last
      if (elapsed < gap) return
      last = now
      const from = performance.now()
      if (warm > 0) warmChunk()
      else {
        step(Math.min(0.06, elapsed / 1000))
        paint()
      }
      // A frame that costs more than its slot is given a longer slot instead
      // of the next one landing on top of it, so the loop holds about a
      // third of the main thread on a phone that struggles, instead of all
      // of it. On a fast machine `work` is under a millisecond and the
      // field keeps its 30 fps.
      const work = performance.now() - from
      gap = Math.min(MAX_FRAME_MS, Math.max(FRAME_MS, work / 0.34))
    }

    const gate = () => {
      if (running && !document.hidden) {
        if (!raf) {
          last = 0
          raf = requestAnimationFrame(frame)
        }
      } else if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      ptr.x = e.clientX - box.left
      ptr.y = e.clientY - box.top
      ptr.on = true
    }
    const onLeave = () => {
      ptr.on = false
    }

    // The wallpaper starts once the page has loaded: while the browser is
    // still fetching, parsing and rendering the first screen, a canvas
    // stepping 30 times a second takes the time the page needs, and that is
    // exactly what is measured as Total Blocking Time. The first frame is
    // still warm, so the field arrives formed, just after the page.
    const start = () => {
      build()
      if (!reduce) gate()
    }
    const defer = () => {
      const idle = window.requestIdleCallback
      if (idle) idle.call(window, start, { timeout: 1800 })
      else globalThis.setTimeout(start, 400)
    }
    let started = false
    const begin = () => {
      if (started) return
      started = true
      defer()
    }
    if (document.readyState === 'complete') begin()
    else window.addEventListener('load', begin, { once: true })
    document.addEventListener('visibilitychange', gate)

    let resizeRaf = 0
    const ro = new ResizeObserver(() => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0
        build()
      })
    })
    ro.observe(el)

    if (fine && !reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerleave', onLeave)
      window.addEventListener('blur', onLeave)
    }

    return () => {
      running = false
      window.removeEventListener('load', begin)
      if (raf) cancelAnimationFrame(raf)
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', gate)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={cx('pointer-events-none block h-full w-full', className)}
      style={style}
    />
  )
}
