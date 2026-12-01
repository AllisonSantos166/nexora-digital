import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'
import { useReducedMotion } from '../lib/useReducedMotion'

/*
  A field of deep violet dots, behind the whole site — texture, not decoration.
  Under the pointer they swell like a lens, so the background answers the
  cursor without ever becoming the subject.

  It is a fixed grid drawn once on a canvas: there is no animation loop. The
  layer repaints only when the pointer moves, and only around it. Phones get the
  grid with no listener at all, and reduced motion removes the lens.
*/

const GAP = 38 // dot spacing in css px
const LENS = 150 // radius the pointer brightens
const BASE_R = 1.3

export function DotLens({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const live = fine && !reduce

    let w = 0
    let h = 0
    let dpr = 1
    let dots: Array<[number, number]> = []
    const ptr = { x: -9999, y: -9999 }
    let raf = 0

    const draw = () => {
      raf = 0
      ctx.clearRect(0, 0, w, h)
      // Every dot away from the pointer in one path, one fill.
      ctx.fillStyle = 'rgba(120,60,220,0.34)'
      ctx.beginPath()
      const lit: Array<[number, number, number]> = []
      for (let i = 0; i < dots.length; i++) {
        const [x, y] = dots[i]
        if (live) {
          const d = Math.hypot(x - ptr.x, y - ptr.y)
          if (d < LENS) {
            const t = 1 - d / LENS
            lit.push([x, y, t * t])
            continue
          }
        }
        ctx.moveTo(x + BASE_R, y)
        ctx.arc(x, y, BASE_R, 0, Math.PI * 2)
      }
      ctx.fill()
      // The few dots under the lens, brighter and larger.
      for (const [x, y, t] of lit) {
        ctx.beginPath()
        ctx.arc(x, y, BASE_R + 1.9 * t, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${Math.round(120 + 88 * t)},${Math.round(60 + 90 * t)},${Math.round(220 + 30 * t)},${0.34 + 0.5 * t})`
        ctx.fill()
      }
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const resize = () => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1)
      w = el.clientWidth
      h = el.clientHeight
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push([x, y])
      if (live) {
        const r = el.getBoundingClientRect()
        ptr.x = window.innerWidth / 2 - r.left
        ptr.y = window.innerHeight / 3 - r.top
      }
      draw()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      ptr.x = e.clientX - r.left
      ptr.y = e.clientY - r.top
      schedule()
    }
    const onLeave = () => {
      ptr.x = -9999
      ptr.y = -9999
      schedule()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    if (live) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerleave', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce])

  return <canvas ref={canvas} aria-hidden className={cx('pointer-events-none fixed inset-0 -z-10 h-full w-full', className)} />
}
