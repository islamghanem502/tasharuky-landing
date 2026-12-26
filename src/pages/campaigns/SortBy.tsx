import { CaretDown } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'

export const sorts = ['near', 'ending', 'need'] as const
export type Sort = (typeof sorts)[number]

type Props = { sort: Sort; onSort: (s: Sort) => void }

// Sort order, a native list for every device
export default function SortBy({ sort, onSort }: Props) {
  const { t } = useLocale()
  return (
    <label className="relative shrink-0">
      <span className="sr-only">{t.sortBy}</span>
      <select
        value={sort}
        onChange={(e) => onSort(e.target.value as Sort)}
        className="h-11 cursor-pointer appearance-none rounded-full bg-page ps-4 pe-10 text-[15px] font-semibold text-ink ring-1 ring-ink/20 transition-shadow ring-inset hover:ring-ink/40 focus-edge"
      >
        {sorts.map((s) => (
          <option key={s} value={s}>
            {t.sorts[s]}
          </option>
        ))}
      </select>
      <CaretDown aria-hidden="true" weight="bold" className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-ink" />
    </label>
  )
}
