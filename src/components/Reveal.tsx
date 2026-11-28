import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, RefObject } from 'react'

import { cx } from '../lib/cx'

/*
  Fade-and-rise on scroll. The animation is a CSS transition and each block
  watches itself with a single IntersectionObserver, so no animation runtime is
  shipped for it. With prefers-reduced-motion the CSS shows the block at once.
*/
export function Reveal({
  children,
  delay = 0,
  className,
  y = 18,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
  as?: 'div' | 'li'
}) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShown(true)
        io.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  const classes = cx('reveal', shown && 'is-visible', className)
  const style = { '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as CSSProperties

  if (as === 'li') {
    return (
      <li ref={ref as RefObject<HTMLLIElement>} className={classes} style={style}>
        {children}
      </li>
    )
  }
  return (
    <div ref={ref as RefObject<HTMLDivElement>} className={classes} style={style}>
      {children}
    </div>
  )
}
