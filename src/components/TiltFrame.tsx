import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { useReducedMotion } from '../lib/useReducedMotion'

/*
  The window leans a couple of degrees toward the pointer and grows to 103%,
  then springs back when the pointer leaves — a repel feel, not a spin. It is
  one transform on a wrapper of its own, so the fade/slide of whatever is
  inside (the changing stage, the entrance) keeps animating inside it and
  neither effect cancels the other.

  Off on touch screens (there is no pointer to follow) and with reduced motion.
*/
export function TiltFrame({
  children,
  className,
  max = 2,
  scale = 1.03,
}: {
  children: ReactNode
  className?: string
  max?: number
  scale?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const target = { x: 0, y: 0, scale: 1 }
    const current = { x: 0, y: 0, scale: 1 }
    let raf = 0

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
      const rect = el.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      target.y = px * max * 2
      target.x = -py * max * 2
      target.scale = scale
      run()
    }

    const leave = () => {
      target.x = 0
      target.y = 0
      target.scale = 1
      run()
    }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      if (raf) cancelAnimationFrame(raf)
      el.style.transform = ''
    }
  }, [max, reduce, scale])

  return (
    <div
      ref={ref}
      className={cx('tilt-frame will-change-transform [transform-style:preserve-3d]', className)}
      style={reduce ? undefined : { transformOrigin: 'center' }}
    >
      {children}
    </div>
  )
}
