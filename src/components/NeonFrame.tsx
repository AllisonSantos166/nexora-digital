import type { CSSProperties, ReactNode } from 'react'

import { cx } from '../lib/cx'

/*
  A lit rim around a main window: two conic gradients travelling along the same
  border in opposite directions, like two lights passing each other. They are
  drawn by pseudo-elements, so the content keeps its own radius, border and
  shadow — and the frame never intercepts a click or a hover.

  This is the only effect on a main window: the lean of the smaller windows is
  applied by useTilt on the window itself, and the two are never combined.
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
    <div className={cx('neon-frame relative isolate', radius, className)} style={{ '--neon-strength': strength } as CSSProperties}>
      {children}
    </div>
  )
}
