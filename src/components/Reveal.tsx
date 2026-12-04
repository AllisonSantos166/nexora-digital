import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, RefObject } from 'react'

import { cx } from '../lib/cx'

/*
  Fade-and-rise on scroll. The animation is a CSS transition and each block
  checks its own position on scroll, so no animation runtime is shipped for it.
  With prefers-reduced-motion the CSS shows the block at once.

  WHY ONE SHARED SCROLL PASS. This used to add a scroll listener and its own
  requestAnimationFrame per Reveal, and a page has dozens of them: every scroll
  event woke as many callbacks as there were blocks, each one reading layout. A
  single listener and a single frame for the whole page does the same work in
  one pass.

  WHY NOT AN INTERSECTIONOBSERVER. It only reports the state it last computed,
  so a block that a fast scroll, an anchor jump or a programmatic scrollToHash
  skips past is never seen as intersecting and stays at opacity 0 — the block
  looks like it vanished for good. Reading the position instead reveals every
  block whose top has already reached the viewport, however it got there.
*/
type Waiter = { node: HTMLElement; show: () => void }

const waiters = new Set<Waiter>()
let frame = 0
let listening = false

function stopListening() {
  if (!listening || waiters.size > 0) return
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  listening = false
}

function check() {
  frame = 0
  // Same threshold the CSS band used: 8% up from the bottom edge.
  const limit = window.innerHeight * 0.92
  waiters.forEach((w) => {
    if (w.node.getBoundingClientRect().top <= limit) {
      w.show()
      waiters.delete(w)
    }
  })
  stopListening()
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(check)
}

function watch(node: HTMLElement, show: () => void) {
  const waiter: Waiter = { node, show }
  waiters.add(waiter)
  if (!listening) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    listening = true
  }
  // The first check runs now, so a block already in view (or already above the
  // fold, after a reload that restored the scroll position) is shown.
  if (!frame) check()
  return () => {
    waiters.delete(waiter)
    stopListening()
  }
}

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
    return watch(node, () => setShown(true))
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
