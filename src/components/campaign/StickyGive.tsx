import { useEffect, useState } from 'react'
import Button from '@/components/shared/Button'
import { cn } from '@/lib/utils'

type Props = {
  label: string
  title: string
  text: string
  box: string // id of the giving box: the bar hides while it is on screen
}

// Bar with the giving button at the bottom of the screen, on phones and tablets
export default function StickyGive({ label, title, text, box }: Props) {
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
        <div className="min-w-0 leading-snug">
          <p className="truncate font-bold text-ink">{title}</p>
          <p className="text-sm text-green">{text}</p>
        </div>
        <Button href={`#${box}`} className="h-12 shrink-0 gap-3 pe-1.5" arrowClassName="size-9">
          {label}
        </Button>
      </div>
    </div>
  )
}
