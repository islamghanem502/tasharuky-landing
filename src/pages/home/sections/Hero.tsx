import type { Hero as HeroContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import Button from '@/components/shared/Button'
import PhotoDeck from '@/components/shared/PhotoDeck'

type Props = { hero: HeroContent; donateHref: string }

// Poster-style hero: grainy green, words on one side, a deck of field photos on the other
// over a soil block with rows of open rings and a small flock. The bottom ends in low hills of white ground,
// with room for the impact card that rises over it (--card-lift).
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-forest text-cream">
      <div aria-hidden="true" className="grain absolute inset-0 -z-10 opacity-60" />

      <div className="wrap grid gap-y-10 pt-[calc(var(--nav-top)+var(--nav-h)+1.5rem)] sm:gap-y-12 sm:pt-[calc(var(--nav-top)+var(--nav-h)+2rem)] pb-[calc(var(--card-lift)+var(--hills)+1.5rem)] lg:grid-cols-2 lg:gap-x-16 lg:pt-[calc(var(--nav-top)+var(--nav-h)+2.5rem)] lg:pb-[calc(var(--card-lift)+var(--hills)+2rem)]">
        {/* words */}
        <div className="self-center">
          <p className="w-fit rounded-[10px] bg-cream px-3 py-1 text-[13px] font-bold sm:px-3.5 sm:text-sm text-forest shadow-[0_6px_16px_-6px_rgb(0_0_0/0.45)]">
            {hero.tag}
          </p>
          <h1 className="mt-4 font-display sm:mt-6 leading-[1.15] font-bold">
            <span className="block text-[clamp(1.9rem,4.6vw,4rem)]">{hero.lead}</span>
            <span className="block text-[clamp(2.6rem,7.4vw,6.6rem)]">
              <Underline className="fill-soil">{hero.accent}</Underline>
            </span>
          </h1>
          <p className="mt-5 max-w-[30em] text-[15px] text-cream/80 sm:mt-6 sm:text-[17px] lg:text-lg">{hero.text}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:mt-9">
            <Button href={donateHref} variant="light" className="max-sm:w-full max-sm:justify-between">
              {hero.donateLabel}
            </Button>
            <Button href={hero.track.href} variant="ghost" icon="ripple" className="max-sm:w-full max-sm:justify-between">
              {hero.track.label}
            </Button>
          </div>
        </div>

        {/* collage */}
        <div className="relative h-[340px] self-center sm:h-[520px] lg:h-[clamp(460px,calc(100svh-240px),580px)]">
          <div className="absolute top-0 right-0 h-[54%] w-[62%] bg-soil shadow-[0_24px_48px_-18px_rgb(0_0_0/0.5)]">
            <div aria-hidden="true" className="grain absolute inset-0" />
          </div>
          <Rings className="absolute top-[6%] left-[10%] h-[66px] w-[50%] text-forest-deep/50" />
          <Birds className="absolute -top-[7%] left-0 w-[46%] text-cream/60" />

          <PhotoDeck slides={hero.slides} className="absolute top-[14%] right-0 bottom-0 left-[9%] sm:right-[6%] sm:left-[10%] lg:right-[10%] lg:left-[6%]" />
        </div>
      </div>
      {/* white ground: low hills instead of a straight edge */}
      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-(--hills) w-full fill-white">
        <path d="M0 52C120 30 210 26 330 40S560 72 720 56 960 18 1110 26 1340 58 1440 44V80H0Z" />
      </svg>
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
