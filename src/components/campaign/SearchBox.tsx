import { useRef } from 'react'
import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { value: string; onChange: (value: string) => void; className?: string }

// Search field with its own clear button
export default function SearchBox({ value, onChange, className }: Props) {
  const { t } = useLocale()
  const input = useRef<HTMLInputElement>(null)

  return (
    <search className={cn('relative h-11', className)}>
      <MagnifyingGlass aria-hidden="true" weight="bold" className="pointer-events-none absolute start-4 top-1/2 size-[18px] -translate-y-1/2" />
      <input
        ref={input}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={t.search}
        placeholder={t.search}
        autoComplete="off"
        enterKeyHint="search"
        className="size-full rounded-full bg-ivory px-11 text-base text-ink ring-1 ring-ink/20 transition-shadow ring-inset placeholder:text-charcoal hover:ring-ink/40 focus-edge [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('')
            input.current?.focus()
          }}
          aria-label={t.clearSearch}
          className="absolute end-1.5 top-1/2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-ink/10"
        >
          <X aria-hidden="true" weight="bold" className="size-4" />
        </button>
      )}
    </search>
  )
}
