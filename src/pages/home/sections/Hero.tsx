import type { Hero as HeroContent } from '@/types/content'
import DonateButton from '@/components/shared/DonateButton'
import PhotoDeck from '@/components/shared/PhotoDeck'

type Props = { hero: HeroContent; donateHref: string }

// Poster-style hero: grainy green, words on one side, a deck of field photos on the other
// over a wheat block with rows of open rings and a small flock.
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-forest text-cream">
      <div aria-hidden="true" className="grain absolute inset-0 -z-10 opacity-60" />

      {/* bottom padding leaves room for the impact card that overlaps the hero */}
      <div className="wrap grid gap-y-14 pt-[calc(var(--nav-top)+var(--nav-h)+2rem)] pb-28 lg:min-h-[max(700px,calc(100svh-21px))] lg:grid-cols-2 lg:gap-x-16 lg:pt-[calc(var(--nav-top)+var(--nav-h)+2.5rem)] lg:pb-32">
        {/* words */}
        <div className="self-center">
          <p className="w-fit rounded-[10px] bg-cream px-3.5 py-1 text-sm font-bold text-forest shadow-[0_6px_16px_-6px_rgb(0_0_0/0.45)]">
            {hero.tag}
          </p>
          <h1 className="mt-6 font-display leading-[1.15] font-bold">
            <span className="block text-[clamp(2.4rem,4.6vw,4rem)]">{hero.lead}</span>
            <span className="block text-[clamp(3.4rem,7.4vw,6.6rem)] [text-shadow:-5px_6px_0_var(--color-wheat)]">
              {hero.accent}
            </span>
          </h1>
          <p className="mt-6 max-w-[30em] text-[17px] text-cream/80 lg:text-lg">{hero.text}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-4">
            <DonateButton href={donateHref}>{hero.donateLabel}</DonateButton>
            <a
              href={hero.track.href}
              className="group inline-flex h-14 items-center gap-2.5 rounded-[10px] border-[1.5px] border-cream/40 px-6 font-semibold transition-colors hover:border-cream hover:bg-cream/[.06]"
            >
              {hero.track.label}
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 transition-transform duration-200 group-hover:-translate-x-1">
                <path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* collage */}
        <div className="relative h-[470px] self-center sm:h-[560px] lg:h-[min(600px,calc(100svh-230px))]">
          <div className="absolute top-0 right-0 h-[54%] w-[62%] bg-wheat shadow-[0_24px_48px_-18px_rgb(0_0_0/0.5)]">
            <div aria-hidden="true" className="grain absolute inset-0" />
          </div>
          <Rings className="absolute top-[6%] left-[10%] h-[66px] w-[50%] text-forest-deep/50" />
          <Birds className="absolute -top-[7%] left-0 w-[46%] text-cream/60" />

          <PhotoDeck slides={hero.slides} className="absolute top-[14%] right-0 bottom-0 left-[9%] sm:right-[6%] sm:left-[10%] lg:right-[10%] lg:left-[6%]" />
        </div>
      </div>
    </section>
  )
}

// Three rows of open rings, like a printed halftone strip
function Rings({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className}>
      <defs>
        <pattern id="rings" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#rings)" />
    </svg>
  )
}

// A small flock, drawn as simple wing strokes
function Birds({ className }: { className?: string }) {
  const flock: [number, number, number][] = [
    [24, 46, 1.3],
    [82, 20, 1],
    [140, 58, 1.15],
    [190, 28, 0.85],
    [228, 70, 0.75],
    [108, 92, 0.8],
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 260 110" className={className} fill="currentColor">
      {flock.map(([x, y, s], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M-16 -2C-10 -7 -4 -6 0 1C4 -6 10 -7 16 -2C10 -3.5 4.5 -1 0 5C-4.5 -1 -10 -3.5 -16 -2Z"
        />
      ))}
    </svg>
  )
}
