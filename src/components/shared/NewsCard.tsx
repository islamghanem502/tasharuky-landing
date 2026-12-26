import { ArrowLeft } from '@phosphor-icons/react'
import type { NewsPost } from '@/types/content'
import Link from '@/components/shared/Link'
import PostDate from '@/components/shared/PostDate'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { post: NewsPost; heading?: 'h2' | 'h3'; featured?: boolean }

// News card: photo, date, title and the first lines; all of it leads to the post.
// On phones it is a short row, photo beside the title. `featured` is large everywhere, and wide on computers.
export default function NewsCard({ post, heading: Title = 'h3', featured }: Props) {
  const { t } = useLocale()
  const { src, alt } = post.image

  return (
    <article
      className={cn('group/card relative flex h-full flex-col panel p-2.5', featured ? 'lg:flex-row lg:items-center' : 'max-sm:flex-row max-sm:items-center')}
    >
      <div className={cn('overflow-hidden o-corners-20', featured ? 'lg:w-1/2 lg:shrink-0' : 'max-sm:w-28 max-sm:shrink-0')}>
        <img
          src={src}
          alt={alt}
          width={1200}
          height={800}
          loading={featured ? undefined : 'lazy'}
          className={cn(
            'aspect-5/3 w-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.05]',
            !featured && 'max-sm:aspect-square',
          )}
        />
      </div>

      <div className={cn('flex flex-1 flex-col px-2.5 pt-3.5 pb-2', featured ? 'lg:px-10 lg:py-6' : 'max-sm:py-1 max-sm:ps-3.5')}>
        <PostDate date={post.date} />
        <Title className={cn('mt-1 text-[17px]/[1.55] font-bold text-ink', featured ? 'lg:mt-2 lg:text-[28px]/[1.45]' : 'max-sm:text-base/[1.55]')}>
          <Link
            href={usePaths().post(post.id)}
            className="transition-colors after:absolute after:inset-0 after:o-corners-26 group-hover/card:text-crimson focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-(--focus,var(--color-blue))"
          >
            {post.title}
          </Link>
        </Title>
        <p className={cn('mt-1.5 line-clamp-2 text-[15px]/[1.75]', featured ? 'lg:mt-3 lg:line-clamp-none lg:text-base/[1.8]' : 'max-sm:hidden')}>
          {post.excerpt}
        </p>
        <p
          aria-hidden="true"
          className={cn('mt-auto flex items-center gap-2 pt-3 text-[15px] font-semibold text-crimson', featured ? 'lg:mt-0 lg:pt-5' : 'max-sm:hidden')}
        >
          {t.readNews}
          <ArrowLeft
            weight="bold"
            className="size-4 transition-transform duration-300 group-hover/card:-translate-x-1 ltr:-scale-x-100 ltr:group-hover/card:translate-x-1"
          />
        </p>
      </div>
    </article>
  )
}
