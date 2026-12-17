import { CaretLeft } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import Link from '@/components/shared/Link'

export type Crumb = { label: string; href?: string }

// Trail from the home page to the current page; the last item has no link
export default function Breadcrumb({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  const { t } = useLocale()
  const paths = usePaths()
  const trail: Crumb[] = [{ label: t.home, href: paths.home }, ...items]

  return (
    <nav aria-label={t.breadcrumb}>
      <ol className={cn('flex flex-wrap items-center gap-1.5 text-[13px] sm:text-sm', dark ? 'text-white/70' : 'text-muted')}>
        {trail.map((c, i) => {
          const last = i === trail.length - 1
          return (
            <li key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <CaretLeft aria-hidden="true" weight="bold" className="size-3 ltr:rotate-180" />}
              {last || !c.href ? (
                <span aria-current={last ? 'page' : undefined} className={cn('font-semibold', dark ? 'text-white' : 'text-ink')}>
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className={cn('underline-offset-4 transition-colors hover:underline', dark ? 'hover:text-white' : 'hover:text-ink')}>
                  {c.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
