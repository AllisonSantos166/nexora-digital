"use client"

import * as React from "react"
import { useEffect, useRef } from "react"

/*
  CURSOR RING FIELD — a dense field of small violet rings over the page
  background. Rings are stacked at varied sizes for depth, and they push
  away from the pointer instead of growing: when the cursor passes over a
  ring it slides out of the way and eases back once the cursor leaves.

  Transparent canvas, no idle loop, disabled on touch / reduced motion.
*/

type RGB = [number, number, number]

export interface CursorRingFieldProps {
  background?: string
  colors?: string[]
  density?: number
  dotSize?: number
  speed?: number
  cameraDistance?: number
  spread?: number
  opacity?: number
  className?: string
  style?: React.CSSProperties
}

const MAX_DPR = 1.5
const DEFAULT_COLORS = ["#7c3aed", "#5b21b6", "#6d28d9", "#6d28d9"]
const FALLBACK: RGB = [124, 58, 237]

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
  grad.addColorStop(band - 0.3, tint(0))
  grad.addColorStop(band - 0.16, tint(0.05))
  grad.addColorStop(band - 0.05, tint(0.28))
  grad.addColorStop(band, tint(0.4))
  grad.addColorStop(band + 0.12, tint(0.14))
  grad.addColorStop(band + 0.26, tint(0.02))
  grad.addColorStop(1, tint(0))
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  return sprite
}

const fract = (x: number) => x - Math.floor(x)
const noise = (x: number, y: number) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453)

type FieldRing = {
  bx: number
  by: number
  x: number
  y: number
  sprite: number
  alpha: number
  scale: number
}

export default function CursorRingField({
  colors = DEFAULT_COLORS,
  density = 200,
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

    const gap = Math.max(48, Math.round(spread ?? 64))
    const fieldSize = Math.round(gap * 0.58)
    const cursorSize = Math.round(Math.max(110, gap * 1.05))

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

    const target = { x: -1e4, y: -1e4 }
    const eased = { x: -1e4, y: -1e4 }
    let shown = false
    let raf = 0

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (const ring of rings) {
        const size = fieldSize * ring.scale
        ctx.globalAlpha = Math.min(1, ring.alpha * opacity)
        const sprite = sprites[ring.sprite]
        ctx.drawImage(sprite, ring.x - size / 2, ring.y - size / 2, size, size)
      }
      if (shown) {
        ctx.globalAlpha = 0.34 * opacity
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
      let moving = false

      // Ease the pointer ring.
      if (shown) {
        const dx = target.x - eased.x
        const dy = target.y - eased.y
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
          eased.x = target.x
          eased.y = target.y
        } else {
          eased.x += dx * 0.2
          eased.y += dy * 0.2
          moving = true
        }
      }

      // Repel field rings away from the pointer, spring back when it leaves.
      const reach = gap * 1.85
      const repel = gap * 0.62
      for (const ring of rings) {
        let tox = 0
        let toy = 0
        if (shown) {
          const d = Math.hypot(ring.bx - eased.x, ring.by - eased.y)
          if (d < reach && d > 0.001) {
            const t = 1 - d / reach
            const force = t * t * repel
            tox = ((ring.bx - eased.x) / d) * force
            toy = ((ring.by - eased.y) / d) * force
          }
        }
        const tx = ring.bx + tox
        const ty = ring.by + toy
        const dx = tx - ring.x
        const dy = ty - ring.y
        if (Math.abs(dx) > 0.12 || Math.abs(dy) > 0.12) moving = true
        ring.x += dx * 0.17
        ring.y += dy * 0.17
      }

      draw()
      if (moving) raf = requestAnimationFrame(tick)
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

      rings = []
      const cols = Math.ceil(w / gap) + 2
      const rows = Math.ceil(h / gap) + 2
      for (let j = -1; j < rows; j += 1) {
        for (let i = -1; i < cols; i += 1) {
          const n1 = noise(i, j)
          const n2 = noise(i + 37, j + 71)
          const n3 = noise(i + 91, j + 13)
          // Varied sizes: a mix of small and larger rings for depth.
          const scale = 0.42 + n1 * 0.95
          rings.push({
            bx: i * gap + (n1 - 0.5) * gap * 0.55,
            by: j * gap + (n2 - 0.5) * gap * 0.55,
            x: i * gap + (n1 - 0.5) * gap * 0.55,
            y: j * gap + (n2 - 0.5) * gap * 0.55,
            sprite: Math.floor(n3 * sprites.length) % sprites.length,
            alpha: 0.09 + n2 * 0.13,
            scale,
          })
          // Extra smaller ring on some cells for a denser, layered feel.
          if (n3 > 0.58) {
            rings.push({
              bx: i * gap + (n2 - 0.5) * gap * 0.35 + gap * 0.25,
              by: j * gap + (n1 - 0.5) * gap * 0.35 - gap * 0.18,
              x: i * gap + (n2 - 0.5) * gap * 0.35 + gap * 0.25,
              y: j * gap + (n1 - 0.5) * gap * 0.35 - gap * 0.18,
              sprite: Math.floor(n1 * sprites.length) % sprites.length,
              alpha: 0.06 + n3 * 0.09,
              scale: 0.28 + n2 * 0.4,
            })
          }
        }
      }
      // Draw back-to-front: larger first, smaller on top.
      rings.sort((a, b) => b.scale - a.scale)
      draw()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      shown = true
      target.x = e.clientX
      target.y = e.clientY
      if (eased.x < -100) {
        eased.x = target.x
        eased.y = target.y
        for (const ring of rings) {
          ring.x = ring.bx
          ring.y = ring.by
        }
      }
      schedule()
    }

    const onLeave = () => {
      shown = false
      schedule()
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
