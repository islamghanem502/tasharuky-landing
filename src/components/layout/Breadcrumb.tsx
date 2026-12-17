import { CaretLeft } from '@phosphor-icons/react'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'

export type Crumb = { label: string; href?: string }

// Trail from the home page to the current page; the last item has no link
export default function Breadcrumb({ items }: { items: Crumb[] }) {
  const { t } = useLocale()
  const paths = usePaths()
  const trail: Crumb[] = [{ label: t.home, href: paths.home }, ...items]

  return (
    <nav aria-label={t.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted sm:text-sm">
        {trail.map((c, i) => {
          const last = i === trail.length - 1
          return (
            <li key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <CaretLeft aria-hidden="true" weight="bold" className="size-3 ltr:rotate-180" />}
              {last || !c.href ? (
                <span aria-current={last ? 'page' : undefined} className="font-semibold text-ink">
                  {c.label}
                </span>
              ) : (
                <a href={c.href} className="underline-offset-4 transition-colors hover:text-ink hover:underline">
                  {c.label}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
