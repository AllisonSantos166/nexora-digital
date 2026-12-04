import { useEffect, useRef } from 'react'

import { useReducedMotion } from './useReducedMotion'

/*
  The window leans a couple of degrees toward the pointer and grows to 103%,
  then springs back when the pointer leaves — a repel feel, not a spin.

  The transform is written on the window element itself, so there is no second
  wrapper to disagree with it: the whole frame (background, rim, content) moves
  as one piece instead of the picture sliding out of its own border.

  The window's box is measured when the pointer enters (and again on scroll
  while it is inside), never inside pointermove: reading it there flushed layout
  on every mouse movement, which is the classic way a hover effect starts to
  stutter.

  Off on touch screens (there is no pointer to follow) and with reduced motion.
*/
export function useTilt<T extends HTMLElement>({
  max = 2,
  scale = 1.03,
  enabled = true,
}: {
  max?: number
  scale?: number
  enabled?: boolean
} = {}) {
  const ref = useRef<T>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduce || !enabled) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const target = { x: 0, y: 0, scale: 1 }
    const current = { x: 0, y: 0, scale: 1 }
    const box = { left: 0, top: 0, width: 1, height: 1 }
    let hovering = false
    let measureRaf = 0
    let raf = 0

    const measure = () => {
      const rect = el.getBoundingClientRect()
      box.left = rect.left
      box.top = rect.top
      box.width = rect.width || 1
      box.height = rect.height || 1
    }

    const draw = () => {
      el.style.transform = `perspective(1400px) rotateX(${current.x.toFixed(3)}deg) rotateY(${current.y.toFixed(3)}deg) scale(${current.scale.toFixed(4)})`
    }

    const step = () => {
      raf = 0
      current.x += (target.x - current.x) * 0.16
      current.y += (target.y - current.y) * 0.16
      current.scale += (target.scale - current.scale) * 0.16
      const settled =
        Math.abs(target.x - current.x) < 0.005 &&
        Math.abs(target.y - current.y) < 0.005 &&
        Math.abs(target.scale - current.scale) < 0.0005
      if (settled) {
        current.x = target.x
        current.y = target.y
        current.scale = target.scale
      }
      draw()
      if (!settled) raf = requestAnimationFrame(step)
    }

    const run = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }

    const move = (event: PointerEvent) => {
      const px = (event.clientX - box.left) / box.width - 0.5
      const py = (event.clientY - box.top) / box.height - 0.5
      target.y = px * max * 2
      target.x = -py * max * 2
      target.scale = scale
      run()
    }

    const enter = () => {
      hovering = true
      measure()
    }

    const leave = () => {
      hovering = false
      target.x = 0
      target.y = 0
      target.scale = 1
      run()
    }

    // While the pointer is inside, a scroll moves the window under it: the box
    // is re-measured once per frame instead of once per mouse event.
    const onScroll = () => {
      if (!hovering || measureRaf) return
      measureRaf = requestAnimationFrame(() => {
        measureRaf = 0
        measure()
      })
    }

    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      if (measureRaf) cancelAnimationFrame(measureRaf)
      el.style.transform = ''
    }
  }, [enabled, max, reduce, scale])

  return ref
}
