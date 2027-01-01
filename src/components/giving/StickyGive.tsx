import { useEffect, useState } from 'react'
import Button from '@/components/shared/Button'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = {
  total: string
  box: string // id of the giving box: the bar hides while it is on screen
}

// Bar with the total at the bottom of the screen, on phones and tablets. It goes to the giving box.
export default function StickyGive({ total, box }: Props) {
  const { t } = useLocale()
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    const el = document.getElementById(box)
    if (!el) return
    const watch = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { rootMargin: '-80px 0px' })
    watch.observe(el)
    return () => watch.disconnect()
  }, [box])

  return (
    <div
      data-bar
      inert={hidden}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition-transform duration-300 lg:hidden',
        hidden && 'translate-y-full',
      )}
    >
      <div className="wrap flex items-center justify-between gap-4">
        <p className="text-sm/snug text-ink/80">
          {t.yourGift}
          <b dir="ltr" className="block text-[22px]/tight font-bold text-ink tabular-nums rtl:text-right">
            {total}
          </b>
        </p>
        <Button href={`#${box}`} className="h-12 shrink-0 gap-3 pe-1.5" arrowClassName="size-9">
          {t.finish}
        </Button>
      </div>
    </div>
  )
}
