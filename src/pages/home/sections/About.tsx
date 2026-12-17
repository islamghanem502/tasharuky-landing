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

// House in a deep green card cut at its base; only the tree rises above it, with a soft shadow behind it.
// Fine rain falls behind it and it stands on two low hills; it throws its shadow on the card to one side.
// Motion, once in view: the house and its shadow rise gently into place.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const rise = cn('w-full transition-[translate] duration-[1.4s] ease-soft', !seen && 'motion-safe:translate-y-[9%]')
  const img = { src: about.image.src, width: 900, height: 972, loading: 'lazy' } as const

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[360px] [--r:22px] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[41.7%] bottom-0 overflow-hidden rounded-(--r) bg-deep shadow-[0_2px_4px_rgb(4_40_31/0.15),0_32px_56px_-28px_rgb(4_40_31/0.75)]"
      >
        {/* gentle rain (ghaith) behind the house, and two low hills it stands on */}
        <span className="absolute inset-0 bg-rainfall [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <svg viewBox="0 0 400 216" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[45%] w-full">
          <path d="M0 70C70 40 140 46 210 62S330 54 400 40V216H0Z" fill="#126a54" />
          <path d="M0 120C90 96 170 104 250 116S350 104 400 96V216H0Z" fill="#0a4b3b" />
        </svg>
      </div>

      {/* the house's shadow thrown on the card behind it, as if lit from the front and a little to the side;
          darkest at the base, fading upward */}
      <div aria-hidden="true" className="absolute inset-0 px-[7%] [clip-path:inset(41.7%_0_0_0_round_var(--r))]">
        <div className="translate-x-[5%] opacity-45 blur-[5px] brightness-0 [mask-image:linear-gradient(to_top,black_15%,transparent_80%)]">
          <img {...img} alt="" className={rise} />
        </div>
      </div>

      <div className="relative px-[7%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img {...img} alt={about.image.alt} className={cn(rise, 'drop-shadow-[0_2px_3px_rgb(0_0_0/0.16)] drop-shadow-[0_18px_22px_rgb(0_0_0/0.3)]')} />
      </div>
    </div>
  )
}
