import type { About as AboutContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent }

// About, on a dark green band with straight edges: who we are, what we work in and whom we serve,
// beside the olive tree on a light card.
export default function About({ about }: Props) {
  const { t } = useLocale()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="band section-y bg-forest text-white [--eyebrow:rgb(255_255_255/0.85)] [--text:rgb(255_255_255/0.75)] [--title:var(--color-white)] [&_:focus-visible]:outline-gold"
    >
      <div className="wrap grid items-center gap-x-14 gap-y-12 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] xl:gap-x-20">
        <div>
          <p className="eyebrow">
            {about.area} · {t.since} {about.since}
          </p>
          <h2 id="about-title" className="section-title mt-2">
            {about.title} <Underline className="fill-green-light">{about.accent}</Underline>
          </h2>
          <p className="section-text mt-3">{about.text}</p>

          {/* fields of work: four plain cells between hairlines */}
          <ul className="mt-7 grid grid-cols-2 gap-px border-y border-white/15 bg-white/15 sm:grid-cols-4">
            {about.fields.map((f) => (
              <li key={f.label} className="bg-forest py-4 ps-4 max-sm:odd:ps-0 sm:first:ps-0">
                <BrandIcon name={f.icon} className="size-[22px] text-green-light" />
                <span className="mt-2.5 block text-[14.5px] leading-snug font-bold text-white">{f.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 max-w-[36em]">
            <h3 className="text-[15px] font-bold text-white">{about.serves.title}</h3>
            <p className="mt-1 text-[14.5px] leading-relaxed text-white/70">{about.serves.text}</p>
          </div>
        </div>

        <Collage about={about} />
      </div>
    </section>
  )
}

// House in a light card cut at its base, on the dark band; only the tree rises above it.
// Fine rain falls behind it and it stands on two low hills; its shadow falls on the card.
// Motion, once in view: the house and its shadow rise gently into place.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const rise = cn('w-full transition-[translate] duration-[1.4s] ease-soft', !seen && 'motion-safe:translate-y-[9%]')
  const img = { src: about.image.src, width: 900, height: 972, loading: 'lazy' } as const

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[360px] [--r:22px] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[41.7%] bottom-0 overflow-hidden rounded-(--r) bg-paper shadow-[0_34px_60px_-28px_rgb(0_0_0/0.75)]"
      >
        {/* gentle rain (ghaith) behind the house, and two low hills it stands on */}
        <span className="absolute inset-0 bg-rainfall [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <svg viewBox="0 0 400 216" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[45%] w-full">
          <path d="M0 70C70 40 140 46 210 62S330 54 400 40V216H0Z" className="fill-green-light" opacity=".5" />
          <path d="M0 120C90 96 170 104 250 116S350 104 400 96V216H0Z" fill="#cdeadf" />
        </svg>
      </div>

      {/* the house's shadow on the card, darkest at its base and fading upward */}
      <div aria-hidden="true" className="absolute inset-0 px-[7%] [clip-path:inset(41.7%_0_0_0_round_var(--r))]">
        <div className="origin-bottom scale-x-[1.07] opacity-30 blur-[8px] brightness-0 [mask-image:linear-gradient(to_top,black_10%,transparent_75%)]">
          <img {...img} alt="" className={rise} />
        </div>
      </div>

      <div className="relative px-[7%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img {...img} alt={about.image.alt} className={cn(rise, 'drop-shadow-[0_2px_3px_rgb(0_0_0/0.16)] drop-shadow-[0_18px_22px_rgb(0_0_0/0.3)]')} />
      </div>
    </div>
  )
}
