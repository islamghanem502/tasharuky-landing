import { CalendarBlank } from '@phosphor-icons/react'
import type { NewsPost } from '@/types/content'
import Button from '@/components/shared/Button'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { longDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import Link from '@/components/shared/Link'

type Props = { post: NewsPost; heading?: 'h2' | 'h3'; featured?: boolean }

// News card: photo, date, title and the first lines. `featured` lays it out wide, photo beside the text, from desktop up.
export default function NewsCard({ post, heading: Heading = 'h3', featured }: Props) {
  const { t, locale } = useLocale()
  const to = usePaths().post(post.id)

  return (
    <article
      className={cn(
        'group/card flex h-full flex-col rounded-[22px] bg-white p-2 shadow-card ring-1 ring-forest/[.04] transition-shadow duration-300 hover:shadow-card-hover',
        featured && 'lg:flex-row lg:items-stretch lg:p-3',
      )}
    >
      <div
        className={cn(
          'photo-sweep relative aspect-[16/10] overflow-hidden rounded-[14px] bg-smoke',
          featured && 'lg:aspect-auto lg:min-h-[340px] lg:w-[54%] lg:shrink-0 lg:rounded-[18px]',
        )}
      >
        <img
          src={post.image.src}
          alt={post.image.alt}
          loading={featured ? undefined : 'lazy'}
          className="size-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.04] motion-reduce:transition-none"
        />
      </div>

      <div className={cn('flex flex-1 flex-col px-2.5 pt-4 pb-2', featured && 'lg:justify-center lg:px-8 lg:py-6')}>
        <p className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
          <CalendarBlank aria-hidden="true" weight="duotone" className="size-[18px] text-green-ink" />
          <time dateTime={post.date}>{longDate(post.date, locale)}</time>
        </p>
        <Heading
          className={cn('mt-1.5 line-clamp-3 text-lg leading-snug font-bold text-charcoal', featured && 'lg:line-clamp-none lg:text-3xl lg:leading-[1.4]')}
        >
          <Link href={to} className="transition-colors hover:text-green-ink">
            {post.title}
          </Link>
        </Heading>
        <p className={cn('mt-2 line-clamp-3 text-[14.5px] leading-relaxed text-muted', featured && 'lg:line-clamp-none lg:text-base')}>{post.excerpt}</p>
        <div className="mt-auto pt-4">
          <Button href={to} small variant="outline">
            {t.readNews}
            <span className="sr-only">: {post.title}</span>
          </Button>
        </div>
      </div>
    </article>
  )
}
