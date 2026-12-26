import { useEffect, useState } from 'react'
import Button from '@/components/shared/Button'
import { cn } from '@/lib/utils'

type Props = {
  href: string
  label: string
  hint: string // one short line beside the button, e.g. the progress
  watch: string // id of the box this bar stands in for: the bar hides while that box is on screen
}

// Bottom bar with the main button, on phones and tablets only. It hides while the box it stands in for is in view.
export default function StickyCta({ href, label, hint, watch }: Props) {
  const [covered, setCovered] = useState(false)

  useEffect(() => {
    const box = document.getElementById(watch)
    if (!box) return
    // only the middle of the screen counts, so a box peeking in at the edge does not hide the bar
    const io = new IntersectionObserver(([entry]) => setCovered(entry.isIntersecting), { rootMargin: '-30% 0px -30% 0px' })
    io.observe(box)
    return () => io.disconnect()
  }, [watch])

  return (
    <section
      aria-label={label}
      inert={covered}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-line bg-page/95 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 lg:hidden',
        covered && 'translate-y-full',
      )}
    >
      <div className="wrap flex items-center justify-between gap-4">
        <p className="min-w-0 text-sm/[1.5] font-semibold text-ink">{hint}</p>
        <Button href={href} small>
          {label}
        </Button>
      </div>
    </section>
  )
}
