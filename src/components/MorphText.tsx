import type { CSSProperties, ElementType, ReactNode } from 'react'

import { cx } from '../lib/cx'

/*
  Text that morphs when it changes: every word rises into place in a quick
  stagger, so swapping the copy (the services panel) reads as motion instead of
  a jump-cut. Each word is keyed by its text, so React replaces it on change and
  the CSS animation simply plays — no timers, no library, and reduced motion
  turns it off through the base layer.
*/
export function MorphText({
  text,
  as: As = 'span',
  className,
  delay = 0,
  children,
}: {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  children?: ReactNode
}) {
  const words = text.split(' ')
  return (
    <As className={cx('morph', className)}>
      {words.map((word, i) => (
        <span key={`${i}:${word}`} className="morph-word" style={{ '--i': i, '--delay': `${delay}ms` } as CSSProperties}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
      {children}
    </As>
  )
}
