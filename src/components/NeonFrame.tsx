import type { CSSProperties, ReactNode } from 'react'

import { cx } from '../lib/cx'

/*
  A lit rim around a window: a thin conic gradient travelling along the border.
  It is drawn by a pseudo-element, so the content keeps its own radius, border
  and shadow — and the frame never intercepts a click or a hover.
*/
export function NeonFrame({
  children,
  className,
  radius = 'rounded-card',
  strength = 1,
}: {
  children: ReactNode
  className?: string
  radius?: string
  strength?: number
}) {
  return (
    <div className={cx('neon-frame relative isolate', radius, className)}       style={{ '--neon-strength': strength } as CSSProperties}>
      {children}
    </div>
  )
}
