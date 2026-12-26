import { MagnifyingGlass } from '@phosphor-icons/react'
import Button from '@/components/shared/Button'
import { useLocale } from '@/i18n/locale'

// Nothing matches: say so and offer every campaign back
export default function Empty({ onReset }: { onReset: () => void }) {
  const { t } = useLocale()
  return (
    <div className="mt-3 o-corners-36 bg-ivory px-6 py-10 text-center">
      <span aria-hidden="true" className="mx-auto grid size-14 place-items-center o-corners-full bg-crimson/[.07] text-crimson">
        <MagnifyingGlass weight="bold" className="size-6" />
      </span>
      <p className="mt-3 text-lg font-bold text-ink">{t.noResults}</p>
      <p className="mt-1 mb-5">{t.noResultsHint}</p>
      <Button variant="quiet" onClick={onReset}>
        {t.showAll}
      </Button>
    </div>
  )
}
