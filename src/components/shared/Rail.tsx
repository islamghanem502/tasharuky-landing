import { useId, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { useRail } from '@/hooks/useRail'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { head: ReactNode; children: ReactNode[] }

// Cards in a row that scrolls sideways and runs off the edges of the page, so the next card always shows. By swipe or
// wheel, by the arrows beside the heading, or by the marks under it: a dot for each stop, a pill for the current one.
export default function Rail({ head, children }: Props) {
  const { t } = useLocale()
  const { ref, page, pages, goTo } = useRail<HTMLUListElement>()
  const id = useId()

  return (
    <>
      <div className="wrap flex items-end justify-between gap-8">
        {head}
        {pages > 1 && (
          <div className="flex gap-3 max-md:hidden">
            <Arrow label={t.previous} controls={id} disabled={page === 0} onClick={() => goTo(page - 1)}>
              <ArrowRight weight="bold" className="size-5 ltr:-scale-x-100" />
            </Arrow>
            <Arrow label={t.next} controls={id} disabled={page === pages - 1} onClick={() => goTo(page + 1)}>
              <ArrowLeft weight="bold" className="size-5 ltr:-scale-x-100" />
            </Arrow>
          </div>
        )}
      </div>

      {/* relative: keeps the labels for screen readers inside the row, or they widen the page */}
      <ul
        ref={ref}
        id={id}
        className="relative no-bar bleed mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 sm:gap-5 lg:mt-12 lg:gap-6"
      >
        {children.map((card, i) => (
          <li key={i} className="w-[86%] max-w-[360px] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none lg:w-[calc((100%-3rem)/3)]">
            {card}
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="mt-6 flex justify-center">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1} / ${pages}`}
              aria-current={i === page ? 'true' : undefined}
              aria-controls={id}
              onClick={() => goTo(i)}
              className="group grid h-8 cursor-pointer place-items-center px-1"
            >
              <span
                className={cn(
                  'block h-3 rounded-full transition-[width,background-color] duration-300 ease-soft',
                  i === page ? 'w-9 bg-crimson' : 'w-3 bg-blue/20 group-hover:bg-blue/45',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </>
  )
}

type ArrowProps = { label: string; controls: string; disabled: boolean; onClick: () => void; children: ReactNode }

function Arrow({ label, controls, disabled, onClick, children }: ArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls={controls}
      disabled={disabled}
      onClick={onClick}
      className="grid size-14 cursor-pointer place-items-center rounded-full bg-blue text-ivory transition-[background-color,color,scale] duration-300 hover:bg-crimson active:scale-95 disabled:cursor-default disabled:bg-blue/10 disabled:text-blue/40"
    >
      {children}
    </button>
  )
}
