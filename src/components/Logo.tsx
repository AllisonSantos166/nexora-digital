import { brand, photos } from '../content'
import { cx } from '../lib/cx'

/** The Nexora symbol, cropped from the supplied logo artwork. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cx('relative block size-10 shrink-0 overflow-hidden rounded-[10px] bg-black', className)} aria-hidden>
      <img src={photos.logo} alt="" width={439} height={439} className="absolute left-[-62%] top-[-15%] w-[224%] max-w-none select-none" />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-semibold tracking-[0.12em]">{brand.short}</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.4em] text-violet-text">{brand.suffix}</span>
      </span>
    </span>
  )
}
