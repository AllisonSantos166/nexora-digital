import type { CSSProperties, ReactNode } from 'react'

import { cx } from '../lib/cx'

/*
  A lit rim around a main window: two arcs of light travelling along the same
  border in opposite directions, like two lights passing each other. The light
  is a stroke on the window's own rounded rectangle (see .neon-rim in
  styles.css), so the content keeps its own radius, border and shadow — and the
  frame never intercepts a click or a hover.

  `rimRadius` must match the wrapper's corner radius: the SVG rectangle is drawn
  at the window's edge, and it cannot inherit border-radius.

  This is the only effect on a main window: the lean of the smaller windows is
  applied by useTilt on the window itself, and the two are never combined.
*/
export function NeonFrame({
  children,
  className,
  radius = 'rounded-card',
  rimRadius = '28px',
  strength = 1,
}: {
  children: ReactNode
  className?: string
  radius?: string
  /** The corner radius in px, matching `radius`: 18px for the hero window, 28px for a card, 32px for the panel. */
  rimRadius?: string
  strength?: number
}) {
  return (
    <div className={cx('neon-frame relative isolate', radius, className)} style={{ '--neon-strength': strength } as CSSProperties}>
      {children}
      <svg className="neon-rim" aria-hidden focusable="false">
        <rect className="neon-rim-a" x="0" y="0" width="100%" height="100%" rx={rimRadius} pathLength={100} />
        <rect className="neon-rim-b" x="0" y="0" width="100%" height="100%" rx={rimRadius} pathLength={100} />
      </svg>
    </div>
  )
}
