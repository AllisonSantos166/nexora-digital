import { cx } from '../lib/cx'

/*
  Abstract site previews drawn in markup: a browser frame with a violet hero,
  skeleton copy and cards. Variants stand in for the three kinds of project
  we ship — an institutional site, a shop and a web app.
*/
export type PreviewVariant = 'institutional' | 'loja' | 'landing' | 'app'

const titles: Record<PreviewVariant, string> = {
  institutional: 'Prévia de um site institucional',
  loja: 'Prévia de uma loja virtual',
  landing: 'Prévia de uma landing page',
  app: 'Prévia de uma aplicação web',
}

function Bar({ w, h = 8, className }: { w: string; h?: number; className?: string }) {
  return <span className={cx('block rounded-full bg-white/25', className)} style={{ width: w, height: h }} />
}

function HeroBlock({ variant }: { variant: PreviewVariant }) {
  return (
    <div className="relative overflow-hidden rounded-[12px] bg-[radial-gradient(120%_140%_at_10%_0%,#8b5cf6_0%,#4c1d95_45%,#180a2e_100%)] p-4">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold tracking-[0.18em] text-white/80">NEXORA</span>
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="block h-1 w-4 rounded-full bg-white/30" />
          ))}
        </span>
      </div>
      <div className="mt-6 flex flex-col gap-1.5">
        <Bar w={variant === 'landing' ? '78%' : '64%'} h={11} className="bg-white/80" />
        <Bar w={variant === 'app' ? '40%' : '52%'} h={11} className="bg-white/80" />
        <Bar w="70%" h={5} className="bg-white/35" />
        <Bar w="58%" h={5} className="bg-white/35" />
      </div>
      <div className="mt-4 flex gap-2">
        <span className="block h-5 w-16 rounded-full bg-white/90" />
        <span className="block h-5 w-14 rounded-full bg-white/15 ring-1 ring-white/25" />
      </div>
      {variant === 'app' ? (
        <div className="absolute bottom-3 right-3 grid w-[42%] grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="block h-8 rounded-[6px] bg-white/15 ring-1 ring-inset ring-white/20" />
          ))}
        </div>
      ) : (
        <span className="absolute -right-6 -top-6 size-24 rounded-full bg-white/20 blur-xl" aria-hidden />
      )}
    </div>
  )
}

function Body({ variant }: { variant: PreviewVariant }) {
  if (variant === 'loja') {
    return (
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex flex-col gap-1.5 rounded-[8px] bg-white/[0.06] p-2 ring-1 ring-inset ring-white/10">
            <span className="block aspect-square rounded-[6px] bg-[linear-gradient(150deg,#3b1a63,#120a20)]" />
            <Bar w="70%" h={5} />
            <Bar w="45%" h={5} className="bg-violet-2/70" />
          </span>
        ))}
      </div>
    )
  }
  if (variant === 'app') {
    return (
      <div className="mt-3 flex gap-2">
        <div className="flex w-[30%] flex-col gap-1.5 rounded-[8px] bg-white/[0.05] p-2 ring-1 ring-inset ring-white/10">
          {[0, 1, 2, 3].map((i) => (
            <Bar key={i} w={i === 0 ? '80%' : '60%'} h={5} className={i === 0 ? 'bg-violet-2/80' : undefined} />
          ))}
        </div>
        <div className="flex-1 rounded-[8px] bg-white/[0.04] p-2 ring-1 ring-inset ring-white/10">
          <Bar w="40%" h={5} />
          <div className="mt-2 flex h-[46px] items-end gap-1">
            {[35, 60, 45, 80, 55, 70, 40, 65].map((h, i) => (
              <span key={i} className="flex-1 rounded-t-[3px] bg-violet-2/60" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="mt-3 grid grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <span key={i} className="flex flex-col gap-1.5 rounded-[8px] bg-white/[0.05] p-2 ring-1 ring-inset ring-white/10">
          <span className="block size-4 rounded-[4px] bg-violet-2/70" />
          <Bar w="80%" h={5} className="bg-white/45" />
          <Bar w="60%" h={4} />
          <Bar w="70%" h={4} />
        </span>
      ))}
    </div>
  )
}

export function BrowserMockup({
  variant = 'institutional',
  className,
  label,
}: {
  variant?: PreviewVariant
  className?: string
  label?: string
}) {
  return (
    <div
      className={cx('depth overflow-hidden rounded-[18px] bg-[#0b0614] p-2 ring-1 ring-inset ring-white/12', className)}
      {...(label === '' ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label ?? titles[variant] })}
    >
      <div className="flex items-center gap-1.5 px-1 pb-2">
        <span className="block size-1.5 rounded-full bg-white/30" />
        <span className="block size-1.5 rounded-full bg-white/20" />
        <span className="block size-1.5 rounded-full bg-white/20" />
        <span className="ml-auto flex h-3 w-[46%] items-center rounded-full bg-white/[0.06] px-2">
          <span className="block h-1 w-full rounded-full bg-white/15" />
        </span>
      </div>
      <div className="rounded-[12px] bg-[#0d0718] p-2.5">
        <HeroBlock variant={variant} />
        <Body variant={variant} />
      </div>
    </div>
  )
}
