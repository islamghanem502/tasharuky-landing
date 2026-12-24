import { useEffect, useState } from 'react'
import { Fingerprint } from '@phosphor-icons/react'
import type { Hero } from '@/types/content'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'
import PrintPhoto from './PrintPhoto'

type Props = { photos: Hero['photos']; press: Hero['press'] }

const stay = 6000 // ms on each photo
const rest = 4000 // ms the photo stays whole after it opens

// The print of the hero, with people inside its ridges. Press and hold: the ridges spread until the photo is whole;
// let go early and they draw back. A key press or a screen reader's click opens it without holding.
export default function Imprint({ photos, press }: Props) {
  const [state, setState] = useState<'idle' | 'held' | 'open'>('idle')
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false) // pointer or focus on it
  const [count, setCount] = useState(1) // photos on the page: the rest come once the first has settled
  const reduced = useReducedMotion()
  const { t } = useLocale()
  const hold = () => setState((s) => (s === 'idle' ? 'held' : s))
  const release = () => setState((s) => (s === 'held' ? 'idle' : s))

  useEffect(() => {
    const timer = setTimeout(() => setCount(photos.length), 2500)
    return () => clearTimeout(timer)
  }, [photos.length])

  // next photo by itself, while nobody is on it
  useEffect(() => {
    if (paused || reduced || state !== 'idle' || count < 2) return
    const timer = setTimeout(() => setActive((active + 1) % count), stay)
    return () => clearTimeout(timer)
  }, [active, count, paused, reduced, state])

  // whole for a while, then a print again
  useEffect(() => {
    if (state !== 'open') return
    const timer = setTimeout(() => setState('idle'), rest)
    return () => clearTimeout(timer)
  }, [state])

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="group/print relative mt-6 ms-auto aspect-square w-[min(100%,480px)] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[min(53vw,90svh,850px)] ltr:lg:right-0 ltr:lg:left-auto"
    >
      <div className="absolute inset-0 print-reach motion-safe:animate-reach">
        <PrintPhoto photos={photos.slice(0, count)} active={active} open={state !== 'idle'} onOpened={() => setState('open')} />
      </div>

      <button
        type="button"
        aria-label={press.hint}
        onPointerDown={(e) => e.button === 0 && hold()}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onClick={(e) => e.detail === 0 && hold()}
        onContextMenu={(e) => e.preventDefault()}
        className="absolute inset-0 cursor-pointer touch-manipulation outline-none select-none [-webkit-touch-callout:none]"
      />

      {/* the hint (it carries the focus ring of the print), then what it means once the photo is whole; beside it, one dot per photo */}
      <div
        className={cn(
          'pointer-events-none absolute bottom-5 left-1/2 flex min-h-14 w-max max-w-[92%] -translate-x-1/2 items-center gap-3 rounded-full py-2 ps-2.5 pe-5 text-[15px] leading-snug font-semibold shadow-soft transition-colors duration-500 group-has-[>button:focus-visible]/print:outline-2 group-has-[>button:focus-visible]/print:outline-offset-4 group-has-[>button:focus-visible]/print:outline-gold lg:bottom-9',
          state === 'open' ? 'bg-gold text-ink' : 'bg-crimson-deep text-ivory',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'grid size-9 shrink-0 place-items-center rounded-full transition-[scale,background-color,color] duration-500',
            state === 'open' ? 'bg-ink text-gold' : 'bg-ivory text-crimson-deep',
            state === 'held' && 'scale-85',
          )}
        >
          <Fingerprint weight="bold" className="size-5" />
        </span>
        <output>{state === 'open' ? press.done : press.hint}</output>
        {state !== 'open' && (
          <span className="flex items-center border-s border-ivory/25 ps-2">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                aria-label={t.showPhoto(i + 1)}
                aria-current={i === active}
                onClick={() => {
                  setCount(photos.length)
                  setActive(i)
                }}
                className="group pointer-events-auto grid h-9 cursor-pointer place-items-center rounded-full px-1"
              >
                <span className="block h-2.5 w-2.5 rounded-full bg-ivory/45 transition-[width,background-color] duration-500 ease-soft group-aria-[current=true]:w-6 group-aria-[current=true]:bg-ivory group-hover:bg-ivory" />
              </button>
            ))}
          </span>
        )}
      </div>
    </div>
  )
}
