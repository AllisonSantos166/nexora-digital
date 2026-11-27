import type { Post } from '../content'
import { cx } from '../lib/cx'
import { Link } from '../lib/router'
import { Card } from './Card'
import { LogoMark } from './Logo'

const dateFmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`))

/** A post's cover: large type when it has it, else a drawn violet surface. */
export function PostCover({ post, className }: { post: Post; className?: string }) {
  const tone = post.tone === 'violet' ? 'violet' : post.tone === 'indigo' ? 'indigo' : 'steel'
  return (
    <Card tone={tone} className={cx('grid place-items-center', className)}>
      <span
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(60%_60%_at_70%_30%,#000,transparent)]"
        aria-hidden
      />
      <LogoMark className="absolute right-4 top-4 size-10 rounded-[12px] ring-1 ring-white/25" />
      {post.cover ? (
        <span className="px-6 text-center text-[clamp(38px,6vw,68px)] font-medium leading-none tracking-[-0.05em] text-white/95">{post.cover}</span>
      ) : (
        <span className="text-[15px] font-medium tracking-[0.24em] text-white/70">{post.category.toUpperCase()}</span>
      )}
    </Card>
  )
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article
      className={cx(
        'group relative flex gap-5 rounded-card has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-violet-text',
        featured ? 'flex-col lg:flex-row lg:items-center lg:gap-10' : 'flex-col',
      )}
    >
      <PostCover post={post} className={cx('transition-transform duration-500 group-hover:scale-[1.01]', featured ? 'aspect-[16/10] lg:w-[58%]' : 'aspect-[16/11]')} />
      <div className="flex flex-col gap-2">
        <p className="flex gap-3 text-[14px]">
          <span className="font-medium text-violet-text">{post.category}</span>
          <time dateTime={post.date} className="text-faint">
            {formatDate(post.date)}
          </time>
        </p>
        <h3 className={cx('text-balance font-medium tracking-[-0.02em]', featured ? 'text-[30px] sm:text-[36px]' : 'text-[20px]')}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {post.title}
          </Link>
        </h3>
        <p className="text-pretty text-[16px] leading-[1.5] text-muted">{post.summary}</p>
      </div>
    </article>
  )
}
