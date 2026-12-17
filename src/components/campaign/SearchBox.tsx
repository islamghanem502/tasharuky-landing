import { useRef } from 'react'
import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { value: string; onChange: (value: string) => void; className?: string }

// Search field with its own focus state and clear button (the browser's blue "x" is hidden in globals.css)
export default function SearchBox({ value, onChange, className }: Props) {
  const { t } = useLocale()
  const input = useRef<HTMLInputElement>(null)

  return (
    <search
      className={cn(
        'group relative h-11 rounded-full bg-paper ring-1 ring-forest/10 ring-inset transition duration-200',
        'hover:ring-forest/25 focus-within:bg-white focus-within:ring-2 focus-within:ring-green focus-within:shadow-[0_0_0_4px_rgb(3_157_110/.14)]',
        className,
      )}
    >
      <label>
        <span className="sr-only">{t.search}</span>
        <MagnifyingGlass
          aria-hidden="true"
          weight="bold"
          className="pointer-events-none absolute start-4 top-1/2 size-[18px] -translate-y-1/2 text-muted transition-colors group-focus-within:text-green-ink"
        />
        <input
          ref={input}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.search}
          autoComplete="off"
          enterKeyHint="search"
          className="h-full w-full rounded-full bg-transparent ps-11 pe-11 text-[14.5px] text-ink outline-none placeholder:text-muted focus-visible:outline-none"
        />
      </label>

      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('')
            input.current?.focus()
          }}
          aria-label={t.clearSearch}
          className="absolute end-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-forest/[.07] text-ink transition-colors hover:bg-forest/15 focus-visible:outline-green"
        >
          <X aria-hidden="true" weight="bold" className="size-3.5" />
        </button>
      )}
    </search>
  )
}
