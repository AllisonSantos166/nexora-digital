import { cx } from '../lib/cx'
import { useTilt } from '../lib/useTilt'

/*
  Abstract site previews drawn in markup: a browser frame with a violet hero,
  navigation labels, section cards and a footer. Variants stand in for the three
  kinds of project we ship — an institutional site, a landing page and a
  catalog/web app. Everything is drawn in code, so nothing here is a client's
  real work and nothing has to be loaded as an image.
*/
export type PreviewVariant = 'institutional' | 'landing' | 'app'

const titles: Record<PreviewVariant, string> = {
  institutional: 'Exemplo de site institucional: menu, apresentação, serviços, prova de confiança e contato',
  landing: 'Exemplo de landing page: oferta, benefícios, prova e formulário de contato',
  app: 'Exemplo de catálogo digital: itens com foto, descrição e preço, e pedido pelo WhatsApp',
}

const menu: Record<PreviewVariant, string[]> = {
  institutional: ['Início', 'Sobre', 'Serviços', 'Contato'],
  landing: ['Oferta', 'Benefícios', 'Dúvidas'],
  app: ['Catálogo', 'Categorias', 'Pedido'],
}

const cards: Record<PreviewVariant, string[]> = {
  institutional: ['Quem somos', 'Serviços', 'Fale com a equipe'],
  landing: ['Resultado', 'Como funciona', 'Garantia'],
  app: ['Item 01', 'Item 02', 'Item 03'],
}

function Bar({ w, h = 3, alpha = 0.2 }: { w: string; h?: number; alpha?: number }) {
  return <span className="block rounded-full" style={{ width: w, height: h, background: `rgba(255,255,255,${alpha})` }} />
}

function Chrome({ variant }: { variant: PreviewVariant }) {
  return (
    <div className="flex items-center gap-1.5 px-1 pb-2">
      <span className="block size-1.5 rounded-full bg-white/30" />
      <span className="block size-1.5 rounded-full bg-white/20" />
      <span className="block size-1.5 rounded-full bg-white/20" />
      <span className="ml-1 flex h-3.5 min-w-0 flex-1 items-center gap-1 rounded-full bg-white/[0.06] px-2">
        <span className="block size-1 rounded-full bg-white/25" />
        <span className="truncate text-[6px] leading-none tracking-[0.02em] text-white/40">
          {variant === 'app' ? 'suaempresa.com/catalogo' : 'suaempresa.com.br'}
        </span>
      </span>
    </div>
  )
}

function Nav({ variant }: { variant: PreviewVariant }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[6px] font-semibold tracking-[0.16em] text-white/85">SUA MARCA</span>
      <span className="hidden min-[380px]:flex items-center gap-2">
        {menu[variant].map((label) => (
          <span key={label} className="text-[6px] leading-none text-white/55">
            {label}
          </span>
        ))}
      </span>
      <span className="flex h-3 items-center rounded-full bg-white/90 px-1.5 text-[5px] font-medium leading-none text-[#2a1050]">
        Contato
      </span>
    </div>
  )
}

function HeroBlock({ variant }: { variant: PreviewVariant }) {
  return (
    <div className="relative overflow-hidden rounded-[10px] bg-[radial-gradient(120%_140%_at_10%_0%,#8b5cf6_0%,#4c1d95_45%,#180a2e_100%)] p-3">
      <span className="absolute -right-6 -top-6 size-20 rounded-full bg-white/15 blur-xl" aria-hidden />
      <Nav variant={variant} />
      <div className={cx('mt-4', variant === 'landing' ? 'flex flex-col items-center text-center' : 'grid grid-cols-[1.15fr_0.85fr] items-center gap-2')}>
        <div className={cx('flex flex-col gap-1', variant === 'landing' && 'items-center')}>
          <span className="text-[9px] font-semibold leading-[1.15] tracking-[-0.01em] text-white">
            {variant === 'app' ? 'Tudo o que você vende' : variant === 'landing' ? 'Sua oferta em uma página' : 'Sua empresa em destaque'}
          </span>
          <span className="text-[8px] font-semibold leading-[1.15] tracking-[-0.01em] text-white/85">
            {variant === 'app' ? 'em um só lugar' : variant === 'landing' ? 'com um objetivo claro' : 'com clareza e credibilidade'}
          </span>
          <div className={cx('mt-1 flex flex-col gap-[3px]', variant === 'landing' && 'items-center')}>
            <Bar w="88%" h={2.5} alpha={0.45} />
            <Bar w="70%" h={2.5} alpha={0.3} />
          </div>
          <div className={cx('mt-2 flex gap-1.5', variant === 'landing' && 'justify-center')}>
            <span className="block h-4 w-14 rounded-full bg-white/90" />
            <span className="block h-4 w-12 rounded-full bg-white/15 ring-1 ring-inset ring-white/25" />
          </div>
        </div>
        {variant !== 'landing' ? (
          <div className="grid gap-1">
            <span className="block h-10 rounded-[6px] bg-white/20 ring-1 ring-inset ring-white/25" />
            <div className="grid grid-cols-2 gap-1">
              <span className="block h-5 rounded-[4px] bg-white/15" />
              <span className="block h-5 rounded-[4px] bg-white/15" />
            </div>
          </div>
        ) : null}
      </div>
      <div className={cx('mt-3 flex items-center gap-2 border-t border-white/15 pt-2', variant === 'landing' && 'justify-center')}>
        {['Atendimento', 'Entrega', 'Garantia'].map((label) => (
          <span key={label} className="flex items-center gap-1 text-[5px] leading-none text-white/60">
            <span className="block size-1 rounded-full bg-white/60" />
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

function Body({ variant }: { variant: PreviewVariant }) {
  if (variant === 'app') {
    return (
      <div className="mt-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[6px] font-medium leading-none text-white/80">Catálogo</span>
          <span className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className={cx('block h-2.5 rounded-full px-1.5', i === 0 ? 'bg-violet-2/70' : 'bg-white/10')} />
            ))}
          </span>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {cards[variant].map((label, i) => (
            <div key={label} className="flex flex-col gap-1 rounded-[6px] bg-white/[0.05] p-1.5 ring-1 ring-inset ring-white/10">
              <span className="block h-7 rounded-[3px] bg-violet-2/25 ring-1 ring-inset ring-white/10" />
              <span className="text-[5px] leading-none text-white/75">{label}</span>
              <Bar w="55%" h={2} alpha={0.35} />
              <div className="flex items-center justify-between">
                <span className="text-[5px] leading-none text-violet-text">R$ 00</span>
                <span className="block h-2 w-3 rounded-full bg-white/70" />
              </div>
              <span className="sr-only">{`Item ${i + 1}`}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="mt-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[6px] font-medium leading-none text-white/80">
          {variant === 'landing' ? 'Por que contratar' : 'O que fazemos'}
        </span>
        <span className="text-[5px] leading-none text-white/40">ver todos</span>
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
        {cards[variant].map((label) => (
          <div key={label} className="flex flex-col gap-1 rounded-[6px] bg-white/[0.05] p-1.5 ring-1 ring-inset ring-white/10">
            <span className="block size-3 rounded-[3px] bg-violet-2/70" />
            <span className="text-[5px] leading-none text-white/80">{label}</span>
            <Bar w="90%" h={2} />
            <Bar w="65%" h={2} />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex items-center justify-between rounded-[5px] bg-white/[0.04] px-1.5 py-1 ring-1 ring-inset ring-white/[0.08]">
        <Bar w="34%" h={2} />
        <span className="text-[5px] leading-none text-white/45">depoimentos · números · contato</span>
      </div>
    </div>
  )
}

export function BrowserMockup({
  variant = 'institutional',
  className,
  label,
  tilt = true,
}: {
  variant?: PreviewVariant
  className?: string
  label?: string
  /** The lean toward the pointer. Off where the window is the main one and a lit rim already moves around it. */
  tilt?: boolean
}) {
  const tiltRef = useTilt<HTMLDivElement>({ enabled: tilt })

  return (
    <div
      ref={tiltRef}
      className={cx('depth overflow-hidden rounded-[16px] bg-[#0b0614] p-2 ring-1 ring-inset ring-white/12', className)}
      {...(label === '' ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label ?? titles[variant] })}
    >
      <Chrome variant={variant} />
      <div className="rounded-[12px] bg-[#0d0718] p-2">
        <HeroBlock variant={variant} />
        <Body variant={variant} />
        <div className="mt-2 flex items-center justify-between border-t border-white/[0.08] pt-1.5">
          <span className="text-[5px] leading-none text-white/35">Sua marca · 2026</span>
          <span className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="block size-1 rounded-full bg-white/20" />
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}
