import type { About as AboutContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent }

// About: who we are, what we work in and whom we serve, beside the olive tree on a green box.
export default function About({ about }: Props) {
  const { t } = useLocale()

  return (
    <section id="about" aria-labelledby="about-title" className="sheet section-y bg-page">
      <div className="wrap grid items-center gap-x-14 gap-y-12 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] xl:gap-x-20">
        <div>
          <p className="eyebrow">
            {about.area} · {t.since} {about.since}
          </p>
          <h2 id="about-title" className="section-title mt-2">
            {about.title} <Underline className="fill-green-light">{about.accent}</Underline>
          </h2>
          <p className="section-text mt-3">{about.text}</p>

          <ul className="mt-6 flex flex-wrap gap-2 sm:gap-2.5">
            {about.fields.map((f) => (
              <li
                key={f.label}
                className="flex items-center gap-2.5 rounded-full bg-white py-1.5 ps-1.5 pe-4 text-sm font-semibold text-ink shadow-soft ring-1 ring-line"
              >
                <span className="grid size-8 place-items-center rounded-full bg-green-pale">
                  <BrandIcon name={f.icon} className="size-[18px] text-green-ink" />
                </span>
                {f.label}
              </li>
            ))}
          </ul>

          <p className="mt-7 max-w-[36em] rounded-2xl border-s-[3px] border-green bg-green-pale/70 px-4 py-3.5 text-[13.5px] leading-relaxed text-muted sm:px-5 sm:text-[14.5px]">
            <b className="font-bold text-ink">{about.serves.title}</b> {about.serves.text}
          </p>
        </div>

        <Collage about={about} />
      </div>
    </section>
  )
}

// House in a green card cut at its base; only the tree rises above it.
// Depth: a light texture in the card, and the house's shadow cast on it.
// Motion, once in view: the house starts inside the card and comes up out of it, the card turns from
// green to deep green behind it, then the shadow falls. Reduced motion shows the end.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const inCard = !seen
  const move = 'duration-[1.6s] ease-[cubic-bezier(.5,0,.15,1)] delay-200'
  const img = { src: about.image.src, width: 900, height: 972, loading: 'lazy' } as const

  return (
    <div
      ref={ref}
      className={cn(
        'relative mx-auto w-full max-w-[360px] transition-opacity duration-500 [--r:22px] [--top:41.7%] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none',
        inCard && 'motion-safe:opacity-0',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-(--top) bottom-0 overflow-hidden rounded-(--r) bg-deep shadow-[0_2px_4px_rgb(13_90_71/0.12),0_30px_50px_-26px_rgb(13_90_71/0.75)] transition-[background-color]',
          move,
          inCard && 'motion-safe:bg-green',
        )}
      >
        {/* light texture in the back: a faint lattice and two soft sweeps */}
        <span className="absolute inset-0 bg-lattice" />
        <svg viewBox="0 0 400 220" preserveAspectRatio="none" className="absolute inset-0 size-full fill-none stroke-white">
          <path d="M-20 200C80 120 170 210 260 130S380 60 430 90" strokeWidth="34" strokeOpacity=".035" />
          <path d="M-20 240C90 170 200 250 300 180S400 130 440 150" strokeWidth="18" strokeOpacity=".03" />
        </svg>
      </div>

      {/* the house's shadow cast on the card, leaning away; it falls once the house stands up */}
      <div aria-hidden="true" className="absolute inset-0 px-[7%] [clip-path:inset(var(--top)_0_0_0_round_var(--r))]">
        <img
          {...img}
          alt=""
          className={cn(
            'w-full origin-bottom translate-x-[9%] skew-x-[-14deg] opacity-55 blur-[4px] brightness-0 transition-opacity [mask-image:linear-gradient(to_top,black_10%,transparent_65%)]',
            'delay-[1.2s] duration-1000 ease-soft',
            inCard && 'motion-safe:opacity-0',
          )}
        />
        {/* contact shadow at the base */}
        <span
          className={cn(
            'absolute inset-x-[20%] bottom-[2%] h-[8%] rounded-full bg-black/45 blur-lg transition-[opacity,scale]',
            move,
            inCard && 'motion-safe:scale-x-50 motion-safe:opacity-0',
          )}
        />
      </div>

      {/* clipped to the card while inside it, then open above it */}
      <div
        className={cn(
          'relative px-[7%] transition-[clip-path] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]',
          move,
          inCard && 'motion-safe:[clip-path:inset(var(--top)_0_0_0_round_var(--r))]',
        )}
      >
        <img
          {...img}
          alt={about.image.alt}
          className={cn(
            'w-full origin-bottom drop-shadow-[0_12px_12px_rgb(0_0_0/0.25)] transition-[translate,scale]',
            move,
            inCard && 'motion-safe:translate-y-[24%] motion-safe:scale-[.9]',
          )}
        />
      </div>
    </div>
  )
}
