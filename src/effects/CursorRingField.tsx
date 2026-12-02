"use client"

import * as React from "react"
import { useEffect, useRef } from "react"

/*
  CURSOR RING FIELD — a spread field of soft violet rings over the page
  background, lit up by one bigger ring that eases along under the pointer.

  WHY IT IS CANVAS 2D AND NOT WEBGL. The container is the whole site, so this
  layer must never paint over anything: it is transparent, it has no opaque
  fill, and it stops drawing the moment the pointer does. A field of rings is
  a handful of gradients, not a simulation, so a 2D canvas draws it in a few
  milliseconds and there is no context to lose, no float texture to probe for
  and no atlas to bake. Nothing here runs while the page is idle.

  THE FIELD IS BEHIND THE CONTENT, NOT OVER IT. The rings are decoration; if
  they ever paint over a card, a window or a line of text, the content wins
  wrongly and the site looks broken. So the caller places this layer under
  `main`/`footer` (z-index 0) and those two sit above it (z-index 10): the
  rings show through the page background and the gaps between blocks, and the
  text is always painted last. The layer itself is transparent everywhere: no
  background colour, not even a near-black one.

  COLOUR AND SPREAD. Violet, not white: the palette stays in the brand's
  7c3aed..c4a2ff range and the base alpha is low, so the field reads as
  texture. The spacing (`spread`) is wide on purpose — rings every ~240px
  with a ~340px halo — so the field looks scattered across the page instead
  of tiling it.

  MOTION. A single rAF chain eases the pointer ring toward the raw pointer
  and stops as soon as it settles; the field itself is drawn once per resize
  and once per pointer frame. With prefers-reduced-motion, or on touch, the
  field is drawn once and the pointer never moves it.
*/

type RGB = [number, number, number]

type RingOptions = { push?: number; width?: number; radius?: number; turbulence?: number }

export interface CursorRingFieldProps {
  background?: string
  colors?: string[]
  density?: number
  dotSize?: number
  speed?: number
  cameraDistance?: number
  ring?: RingOptions
  /** Space between field rings, in css px. Wider means more scattered. */
  spread?: number
  /** Opacity of the whole layer, 0..1. */
  opacity?: number
  className?: string
  style?: React.CSSProperties
}

const MAX_DPR = 1.5
const DEFAULT_COLORS = ["#7c3aed", "#5b21b6", "#6d28d9"]
const FALLBACK: RGB = [157, 85, 255]

/** Hex or rgb()/hsl()-free colours; anything else falls back to violet. */
function toRgb(input: string | undefined, fallback: RGB = FALLBACK): RGB {
  if (!input) return fallback
  const s = String(input).trim().toLowerCase()
  if (s.startsWith("#")) {
    let h = s.slice(1)
    if (h.length === 3) h = h.split("").map((c) => c + c).join("")
    if (h.length !== 6 || /[^0-9a-f]/.test(h)) return fallback
    const n = parseInt(h, 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const m = s.match(/^rgba?\(([^)]+)\)$/)
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter((p) => p.length > 0).map(Number)
    if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)) {
      return [parts[0], parts[1], parts[2]]
    }
  }
  return fallback
}

/**
 * A soft annulus on its own canvas: hollow centre, a violet band around
 * 0.68r, and a feathered edge both ways. Every field ring is this sprite
 * drawn larger or smaller with an alpha, so nothing builds a gradient per
 * frame.
 */
function makeRingSprite(color: RGB, band = 0.68, size = 256): HTMLCanvasElement | null {
  const sprite = document.createElement("canvas")
  sprite.width = size
  sprite.height = size
  const ctx = sprite.getContext("2d")
  if (!ctx) return null
  const half = size / 2
  const [r, g, b] = color
  const tint = (a: number) => `rgba(${r},${g},${b},${a})`
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half)
  grad.addColorStop(0, tint(0))
  grad.addColorStop(band - 0.26, tint(0))
  grad.addColorStop(band - 0.14, tint(0.06))
  grad.addColorStop(band - 0.04, tint(0.32))
  grad.addColorStop(band, tint(0.45))
  grad.addColorStop(band + 0.1, tint(0.18))
  grad.addColorStop(band + 0.24, tint(0.03))
  grad.addColorStop(1, tint(0))
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  return sprite
}

const fract = (x: number) => x - Math.floor(x)
const noise = (x: number, y: number) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453)

type FieldRing = { x: number; y: number; sprite: number; alpha: number; scale: number }

export default function CursorRingField({
  colors = DEFAULT_COLORS,
  density = 150,
  spread,
  opacity = 1,
  className,
  style,
}: CursorRingFieldProps) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext("2d")
    if (!ctx) return

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fine =
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const live = fine && !reduce

    const gap = Math.max(160, Math.round(spread ?? Math.max(200, density * 1.6)))
    const fieldSize = Math.round(gap * 1.1)
    const cursorSize = Math.round(Math.max(200, gap * 1.2))

    const sprites = colors
      .map((c) => makeRingSprite(toRgb(c)))
      .filter((s): s is HTMLCanvasElement => s !== null)
    if (sprites.length === 0) return
    const cursorSprite = makeRingSprite(toRgb(colors[colors.length - 1]), 0.6, 256)
    if (!cursorSprite) return

    let w = 1
    let h = 1
    let dpr = 1
    let rings: FieldRing[] = []

    // The pointer ring: raw target, eased position, and whether it is shown.
    const target = { x: -1e4, y: -1e4 }
    const eased = { x: -1e4, y: -1e4 }
    let shown = false
    let raf = 0

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const reach = gap * 2.1
      for (const ring of rings) {
        // The field answers the pointer, but only the ring near it.
        let lit = 0
        if (shown) {
          const d = Math.hypot(ring.x - eased.x, ring.y - eased.y)
          if (d < reach) {
            const t = 1 - d / reach
            lit = t * t
          }
        }
        const scale = ring.scale * (1 + 0.35 * lit)
        const size = fieldSize * scale
        ctx.globalAlpha = Math.min(1, ring.alpha * (1 + 0.85 * lit) * opacity)
        const sprite = sprites[ring.sprite]
        ctx.drawImage(sprite, ring.x - size / 2, ring.y - size / 2, size, size)
      }
      if (shown) {
        ctx.globalAlpha = 0.42 * opacity
        ctx.drawImage(
          cursorSprite,
          eased.x - cursorSize / 2,
          eased.y - cursorSize / 2,
          cursorSize,
          cursorSize,
        )
      }
      ctx.globalAlpha = 1
    }

    const tick = () => {
      raf = 0
      const dx = target.x - eased.x
      const dy = target.y - eased.y
      const done = Math.abs(dx) < 0.4 && Math.abs(dy) < 0.4
      if (done) {
        eased.x = target.x
        eased.y = target.y
      } else {
        eased.x += dx * 0.18
        eased.y += dy * 0.18
      }
      draw()
      // Keep easing while it is still moving; stop the loop once it settles.
      if (!done) raf = requestAnimationFrame(tick)
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const build = () => {
      dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1)
      w = Math.max(1, el.clientWidth)
      h = Math.max(1, el.clientHeight)
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)

      // A jittered grid, not a lattice: every ring is nudged off its cell so
      // the field never reads as a tiled texture.
      rings = []
      const cols = Math.ceil(w / gap) + 2
      const rows = Math.ceil(h / gap) + 2
      for (let j = -1; j < rows; j += 1) {
        for (let i = -1; i < cols; i += 1) {
          const n1 = noise(i, j)
          const n2 = noise(i + 37, j + 71)
          rings.push({
            x: i * gap + (n1 - 0.5) * gap * 0.5,
            y: j * gap + (n2 - 0.5) * gap * 0.5,
            sprite: Math.floor(n1 * sprites.length) % sprites.length,
            alpha: 0.1 + n2 * 0.14,
            scale: 0.78 + n1 * 0.44,
          })
        }
      }
      draw()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      shown = true
      target.x = e.clientX
      target.y = e.clientY
      if (eased.x < -100) {
        // First sight of the pointer: start the ring where it is, not a
        // thousand pixels away, so it doesn't fly in from off-screen.
        eased.x = target.x
        eased.y = target.y
      }
      schedule()
    }

    const onLeave = () => {
      shown = false
      draw()
    }

    build()

    const ro = new ResizeObserver(build)
    ro.observe(el)

    if (live) {
      window.addEventListener("pointermove", onMove, { passive: true })
      window.addEventListener("pointerleave", onLeave)
      window.addEventListener("blur", onLeave)
    }

    return () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      ro.disconnect()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("blur", onLeave)
    }
  }, [colors, density, spread, opacity])

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={className}
      style={{
        // Transparent by contract: this layer is behind the content and must
        // never paint a plate of colour over it.
        display: "block",
        width: "100%",
        height: "100%",
        background: "transparent",
        pointerEvents: "none",
        ...style,
      }}
    />
  )
}
