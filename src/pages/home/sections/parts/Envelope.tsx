import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  card: ReactNode // on the card
  selected: boolean
  children: ReactNode // printed on the front
}

// Open paper envelope with a card coming out of it. The card of the chosen one rises and turns gold.
// Goes inside a label with the `group` class. Drawn on a 280 x 290 grid: the open flap is above y = 100, the body below.
export default function Envelope({ card, selected, children }: Props) {
  return (
    <span className="relative block aspect-[280/290] rounded-2xl outline-offset-8 outline-gold transition-transform duration-300 group-active:scale-[0.98] group-has-[[type=radio]:focus-visible]:outline-3">
      {/* back: the open flap and the inside. It also casts the shadow, down and to the right. */}
      <svg viewBox="0 0 280 290" aria-hidden="true" className="absolute inset-0 size-full overflow-visible envelope-shadow">
        <path d="M0 102 128 9q12-9 24 0l128 93v174a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14Z" fill="#bd3d30" />
        <path d="M0 102h280v60H0Z" fill="#5e1912" />
      </svg>

      <span
        className={cn(
          'absolute inset-x-[8%] top-[17%] flex h-[62%] flex-col items-center rounded-xl pt-[9%] text-ink shadow-[4px_6px_10px_rgb(60_12_8/0.45)] transition-[translate,background-color] duration-500 ease-soft motion-reduce:transition-none',
          selected ? '-translate-y-[14%] bg-gold' : 'bg-white group-hover:-translate-y-[6%]',
        )}
      >
        {card}
      </span>

      {/* front: two side folds, then the lower fold over them */}
      <svg viewBox="0 0 280 290" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        <g className="fold-shadow">
          <path d="M0 102 140 200 5 286q-5-4-5-10Z" fill="#b2382c" />
          <path d="M280 102 140 200 275 286q5-4 5-10Z" fill="#9f3025" />
        </g>
        <path className="fold-shadow" d="M4 286 127 187q13-10 26 0l123 99q-4 4-10 4H14q-6 0-10-4Z" fill="#c94436" />
      </svg>

      <span className="absolute inset-x-0 bottom-[17%] mx-auto aspect-square w-[16%] rounded-full bg-gold shadow-[2px_3px_5px_rgb(60_12_8/0.5)]">
        <img src="/images/brand/icon-ink.webp" alt="" width={119} height={160} loading="lazy" className="absolute inset-0 m-auto h-[58%] w-auto" />
      </span>
      <span className="absolute inset-x-1 bottom-[4.5%] text-center text-[13px]/tight font-semibold text-white tight:text-xs/tight lg:text-base/tight">
        {children}
      </span>
    </span>
  )
}
