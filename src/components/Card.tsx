import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { InkCurrent } from './InkCurrent'

/*
  Surfaces. Every card is a lit squircle; `tone` picks its light:
  - plain: near-black glass, for lists and forms
  - violet: electric purple, for feature cards
  - indigo: deep violet lifting to purple
  - stripes: violet light through vertical slats (the stat card)
  - steel: cool charcoal, for neutral media
*/
export type CardTone = 'plain' | 'violet' | 'indigo' | 'stripes' | 'steel'

const tones: Record<CardTone, string> = {
  plain: 'bg-surface',
  violet: 'bg-[radial-gradient(120%_80%_at_50%_100%,#d8b4fe_0%,#a855f7_28%,#7c3aed_55%,#3b0d6e_85%,#160724_100%)]',
  indigo: 'bg-[radial-gradient(120%_90%_at_50%_100%,#a78bfa_0%,#6d28d9_40%,#2e1065_75%,#12071f_100%)]',
  stripes:
    'bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0)_0_7px,rgb(216_180_254/0.16)_7px_9px),radial-gradient(90%_70%_at_50%_15%,#b9a2f2_0%,#6d28d9_45%,#2a1050_100%)]',
  steel: 'bg-[linear-gradient(160deg,#241a33_0%,#0d0816_100%)]',
}

export function Card({
  tone = 'plain',
  children,
  className,
  as: As = 'div',
  interactive = false,
  ink = true,
  id,
}: {
  id?: string
  tone?: CardTone
  children: ReactNode
  className?: string
  as?: 'div' | 'article' | 'li' | 'section'
  interactive?: boolean
  /** The pointer ink. Only the dark surfaces carry it; vivid fills do not need it. */
  ink?: boolean
}) {
  return (
    <As
      id={id}
      className={cx(
        'depth relative isolate overflow-hidden rounded-card',
        tones[tone],
        interactive && 'transition-transform duration-300 ease-out hover:-translate-y-1',
        !interactive && 'select-text',
        className,
      )}
    >
      {ink && (tone === 'plain' || tone === 'steel') ? <InkCurrent /> : null}
      {children}
    </As>
  )
}

/** The text block that sits at the top of a feature card. */
export function CardText({ title, body, className }: { title: ReactNode; body: ReactNode; className?: string }) {
  return (
    <div className={cx('relative z-10 flex flex-col gap-1 p-5 sm:p-6', className)}>
      <h3 className="text-[16px] font-medium text-white">{title}</h3>
      <p className="text-pretty text-[16px] leading-[1.42] text-white/85">{body}</p>
    </div>
  )
}
