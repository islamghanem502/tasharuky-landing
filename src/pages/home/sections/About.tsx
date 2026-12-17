import type { About as AboutContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import { HangingDrops } from '@/components/brand/Illustrations'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent }

// About: who we are, what we work in and whom we serve, beside the olive tree on a green box.
export default function About({ about }: Props) {
  const { t } = useLocale()

  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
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

// House in a deep green box cut at its base; only the tree rises above it.
// Depth: light behind the house, its shadow on the box, drops hanging in the back.
// Motion: as the section scrolls in, the house rises out of the box while the box sinks a little;
// the drops sway.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.25)
  const img = { src: about.image.src, width: 900, height: 972, loading: 'lazy' } as const

  return (
    <div
      ref={ref}
      className={cn(
        'relative mx-auto w-full max-w-[360px] transition-opacity duration-700 ease-soft [--r:22px] [view-timeline-name:--collage] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none',
        !seen && 'motion-safe:opacity-0',
      )}
    >
      <div aria-hidden="true" className="scroll-sink absolute inset-x-0 top-[41.7%] bottom-0 overflow-hidden rounded-(--r) bg-deep shadow-lift">
        <span className="absolute inset-0 bg-drops-light" />
        {/* light behind the house */}
        <span className="absolute inset-x-[10%] -top-[30%] h-[110%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.16),transparent)]" />
        <HangingDrops className="absolute start-[5%] top-0 w-[30%] origin-top text-white/[.1] motion-safe:animate-sway" />
        {/* the house's shadow on the ground */}
        <span className="absolute inset-x-[16%] bottom-[2%] h-[12%] rounded-full bg-black/35 blur-xl" />
      </div>

      <div className="relative px-[7%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img {...img} alt={about.image.alt} className="scroll-lift w-full drop-shadow-[0_18px_16px_rgb(0_0_0/0.32)]" />
      </div>
    </div>
  )
}
