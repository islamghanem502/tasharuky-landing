import { useEffect, useState } from 'react'
import Button from '@/components/shared/Button'

type Props = {
  href: string
  label: string
  hint: string // one short line beside the button, e.g. the progress
  watch: string // id of the box this bar stands in for: the bar hides while that box is on screen
}

// Bottom bar with the main call to action, on phones and tablets only. It hides while the box it stands in for is in view.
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
    <div
      aria-hidden={covered}
      inert={covered}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgb(7_58_47/0.4)] backdrop-blur transition-transform duration-300 lg:hidden motion-reduce:transition-none ${covered ? 'translate-y-full' : ''}`}
    >
      <div className="mx-auto flex max-w-[560px] items-center justify-between gap-4">
        <p className="min-w-0 text-[13px] leading-snug font-semibold text-muted">{hint}</p>
        <Button href={href} small>
          {label}
        </Button>
      </div>
    </div>
  )
}
