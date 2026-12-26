import { CaretLeft } from '@phosphor-icons/react'
import Link from '@/components/shared/Link'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

export type Crumb = { label: string; href?: string }

// Trail from the home page to the current page, on one line: a campaign's title is cut short. The last item has no link
export default function Breadcrumb({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  const { t } = useLocale()
  const paths = usePaths()
  const trail: Crumb[] = [{ label: t.home, href: paths.home }, ...items]

  return (
    <nav aria-label={t.breadcrumb}>
      <ol className="flex items-center gap-1.5 text-sm">
        {trail.map((c, i) => {
          const last = i === trail.length - 1
          return (
            <li key={c.label} className={cn('flex items-center gap-1.5', c.label.length > 24 ? 'min-w-0' : 'shrink-0')}>
              {i > 0 && <CaretLeft aria-hidden="true" weight="bold" className="size-3 shrink-0 ltr:rotate-180" />}
              {last || !c.href ? (
                <span aria-current={last ? 'page' : undefined} className={cn('truncate py-1 font-semibold', !dark && 'text-ink')}>
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="truncate py-1 underline-offset-4 hover:underline">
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
