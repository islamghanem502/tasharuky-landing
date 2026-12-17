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
                className="flex items-center gap-2.5 rounded-full bg-white py-1.5 ps-1.5 pe-4 text-sm font-semibold text-forest shadow-soft ring-1 ring-line"
              >
                <span className="grid size-8 place-items-center rounded-full bg-green-pale">
                  <BrandIcon name={f.icon} className="size-[18px] text-green-ink" />
                </span>
                {f.label}
              </li>
            ))}
          </ul>

          <p className="mt-7 max-w-[36em] rounded-2xl border-s-[3px] border-green bg-green-pale/70 px-4 py-3.5 text-[13.5px] leading-relaxed text-muted sm:px-5 sm:text-[14.5px]">
            <b className="font-bold text-forest">{about.serves.title}</b> {about.serves.text}
          </p>
        </div>

        <Collage about={about} />
      </div>
    </section>
  )
}

// House in a green box cut at its base; only the tree rises above it.
// On view: the box comes in, the house rises out of it, then its shadow falls to the side.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const hidden = !seen && 'motion-safe:opacity-0'
  const img = { src: about.image.src, width: 900, height: 972, loading: 'lazy' } as const

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[360px] [--r:22px] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none">
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-[41.7%] bottom-0 overflow-hidden rounded-(--r) bg-[radial-gradient(90%_80%_at_25%_15%,#14b07f_0%,var(--color-green)_45%,var(--color-green-ink)_100%)] shadow-lift transition-[opacity,translate] duration-700 ease-soft',
          hidden,
          !seen && 'motion-safe:translate-y-4',
        )}
      >
        <Scene />
      </div>

      {/* cast shadow on the box only, to the side away from the sun */}
      <div aria-hidden="true" className="absolute inset-0 px-[7%] [clip-path:inset(41.7%_0_0_0_round_var(--r))]">
        <div
          className={cn(
            'origin-bottom translate-x-[6%] skew-x-[-10deg] opacity-25 blur-[6px] brightness-0 transition-opacity delay-[900ms] duration-1000 ease-soft [mask-image:linear-gradient(to_top,black_15%,transparent_70%)]',
            hidden,
          )}
        >
          <img {...img} alt="" className="w-full" />
        </div>
      </div>

      <div className="relative px-[7%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img
          {...img}
          alt={about.image.alt}
          className={cn('w-full transition-[opacity,translate] delay-200 duration-[1.2s] ease-soft', hidden, !seen && 'motion-safe:translate-y-[12%]')}
        />
      </div>
    </div>
  )
}

// A soft sun and one low hill, nothing more
function Scene() {
  return (
    <svg viewBox="0 0 400 216" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      <circle cx="70" cy="56" r="34" className="fill-gold" opacity="0.18" />
      <circle cx="70" cy="56" r="18" className="fill-gold" opacity="0.85" />
      <path d="M0 184C90 160 170 166 250 178S360 170 400 176V216H0Z" className="fill-white" opacity="0.12" />
    </svg>
  )
}
