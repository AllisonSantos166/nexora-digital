import { brand, photos } from '../content'
import { cx } from '../lib/cx'

/** The Inovavexa symbol: a square crop of the supplied artwork. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cx('relative block size-10 shrink-0 overflow-hidden rounded-[10px] bg-black', className)} aria-hidden>
      <img src={photos.logo} alt="" width={320} height={320} decoding="async" className="h-full w-full select-none object-cover" />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[16px] font-semibold tracking-[0.08em]">{brand.short}</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.38em] text-violet-text">{brand.suffix}</span>
      </span>
    </span>
  )
}
