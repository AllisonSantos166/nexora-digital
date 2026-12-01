import { brand, photos } from '../content'
import { cx } from '../lib/cx'

/**
  The Inovavexa symbol: the prism mark from the logo lockup. The artwork sits on
  black, so `mix-blend-screen` drops the background into the dark header instead
  of showing a black rectangle.
*/
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cx('relative block h-9 w-[66px] shrink-0', className)} aria-hidden>
      <img src={photos.logo} alt="" width={400} height={220} decoding="async" className="h-full w-full select-none object-contain mix-blend-screen" />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[16px] font-semibold tracking-[0.08em]">{brand.short}</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.38em] text-violet-text">{brand.suffix}</span>
      </span>
    </span>
  )
}
