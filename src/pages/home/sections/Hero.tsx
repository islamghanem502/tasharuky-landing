import type { Hero as HeroContent } from '@/types/content'
import GroundArt from '@/components/brand/GroundArt'
import DonateButton from '@/components/shared/DonateButton'

type Props = { hero: HeroContent; donateHref: string }

// Poster-style hero: grainy green, words on one side, a field-photo collage on the other
// (leaf block, ring dots, birds), line drawings growing from the ground under the words.
export default function Hero({ hero, donateHref }: Props) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-forest text-cream">
      <div aria-hidden="true" className="grain absolute inset-0 -z-20 opacity-60" />

      <div className="wrap grid gap-y-12 pt-[calc(var(--nav-top)+var(--nav-h)+2.5rem)] lg:min-h-[max(680px,calc(100svh-21px))] lg:grid-cols-2 lg:gap-x-12 lg:pt-[calc(var(--nav-top)+var(--nav-h)+3rem)]">
        {/* words */}
        <div className="relative self-center lg:pb-40">
          <p className="w-fit rounded-[10px] bg-cream px-3.5 py-1 text-sm font-bold text-forest shadow-[0_6px_16px_-6px_rgb(0_0_0/0.45)]">{hero.tag}</p>
          <h1 className="mt-6 font-display leading-[1.2] font-bold">
            <span className="block text-[clamp(2.4rem,4.6vw,4rem)]">{hero.lead}</span>
            <span className="block text-[clamp(3.2rem,7vw,6.2rem)] [text-shadow:-5px_6px_0_var(--color-leaf)]">
              {hero.accent}
            </span>
          </h1>
          <p className="mt-6 max-w-[30em] text-[17px] text-cream/80 lg:text-lg">{hero.text}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <DonateButton href={donateHref}>{hero.donateLabel}</DonateButton>
            <a
              href={hero.track.href}
              className="border-b-[1.5px] border-cream/45 pb-0.5 font-medium transition-colors hover:border-cream"
            >
              {hero.track.label}
            </a>
          </div>
        </div>

        {/* collage */}
        <div className="relative h-[420px] self-end sm:h-[520px] lg:h-[min(600px,calc(100svh-170px))]">
          <div className="absolute top-[6%] right-0 h-[52%] w-[64%] bg-leaf shadow-[0_24px_48px_-18px_rgb(0_0_0/0.5)]">
            <div aria-hidden="true" className="grain absolute inset-0" />
          </div>

          <img
            src={hero.image.src}
            alt={hero.image.alt}
            width={1600}
            height={1200}
            fetchPriority="high"
            className="absolute bottom-0 left-0 h-[78%] w-[86%] rounded-t-[28px] object-cover shadow-[0_-10px_50px_-12px_rgb(0_0_0/0.55)] object-[60%_50%] contrast-[1.08] grayscale"
          />

          <Rings className="absolute top-[11%] left-[8%] h-[66px] w-[52%] text-forest-deep/50" />
          <Birds className="absolute -top-[4%] left-0 w-[40%] text-cream/55" />
        </div>
      </div>

      <GroundArt className="absolute right-0 bottom-0 -z-10 hidden h-64 w-1/2 text-[#a9d996]/40 lg:block" />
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
    [20, 40, 1],
    [70, 18, 0.8],
    [120, 52, 0.9],
    [165, 26, 0.7],
    [205, 60, 0.6],
    [95, 80, 0.65],
  ]
  return (
    <svg aria-hidden="true" viewBox="0 0 240 100" className={className} fill="currentColor">
      {flock.map(([x, y, s], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M-14 -2C-9 -6 -4 -5 0 1C4 -5 9 -6 14 -2C9 -3 4 -1 0 4C-4 -1 -9 -3 -14 -2Z"
        />
      ))}
    </svg>
  )
}
