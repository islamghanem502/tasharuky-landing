import { useState, type CSSProperties } from 'react'
import { Fingerprint } from '@phosphor-icons/react'
import type { Hero } from '@/types/content'
import LargePrint from '@/components/brand/LargePrint'
import { cn } from '@/lib/utils'

type Props = { press: Hero['press'] }

// The large print, which the visitor presses and holds: gold spreads through its ridges from the corner,
// and draws back if they let go early. A key press or a screen reader's click fills it without holding.
export default function Imprint({ press }: Props) {
  const [state, setState] = useState<'idle' | 'held' | 'done'>('idle')
  const filled = state !== 'idle'
  const release = () => setState((s) => (s === 'held' ? 'idle' : s))

  return (
    <div className="relative mt-10 ms-auto aspect-square w-[min(100%,480px)] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[min(46vw,88%,660px)] ltr:lg:right-0 ltr:lg:left-auto">
      <button
        type="button"
        aria-label={press.hint}
        onPointerDown={(e) => e.button === 0 && setState((s) => (s === 'idle' ? 'held' : s))}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onClick={(e) => e.detail === 0 && setState((s) => (s === 'idle' ? 'held' : s))}
        onContextMenu={(e) => e.preventDefault()}
        className="absolute inset-0 cursor-pointer touch-manipulation rounded-tr-full outline-offset-[-6px] select-none [-webkit-touch-callout:none] ltr:-scale-x-100"
      >
        <LargePrint className="absolute inset-0 size-full fill-ivory print-reach motion-safe:animate-reach" />
        <span
          aria-hidden="true"
          style={{ '--reach': filled ? '76%' : '0%', transitionDuration: filled ? '1.8s' : '0.6s' } as CSSProperties}
          onTransitionEnd={() => setState((s) => (s === 'held' ? 'done' : s))}
          className="absolute inset-0 print-reach transition-[--reach] ease-linear"
        >
          <LargePrint className="size-full fill-gold" />
        </span>
      </button>

      {/* the hint, then what it means once the print is left */}
      <output
        className={cn(
          'pointer-events-none absolute bottom-6 left-1/2 flex w-max max-w-[88%] -translate-x-1/2 items-center gap-3 rounded-full py-2.5 ps-3 pe-5 text-[15px] leading-snug font-semibold shadow-soft transition-colors duration-500 lg:bottom-10',
          state === 'done' ? 'bg-ivory text-ink' : 'bg-crimson-deep text-ivory',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'grid size-9 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform duration-500',
            state === 'held' && 'scale-85',
          )}
        >
          <Fingerprint weight="bold" className="size-5" />
        </span>
        {state === 'done' ? press.done : press.hint}
      </output>
    </div>
  )
}
