import type { About as AboutContent } from '@/types/content'
import Birds from '@/components/brand/Birds'
import Underline from '@/components/brand/Underline'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { torn } from '@/lib/torn'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent }

const tear = torn({ seed: 11 })

// About: who we are and whom we serve, on a green band torn at both edges.
// The page behind the tears is white above and the next section's tint below.
export default function About({ about }: Props) {
  const { t } = useLocale()

  return (
    <section id="about" aria-labelledby="about-title" className="bg-[linear-gradient(to_bottom,var(--color-white)_50%,var(--color-green-pale)_50%)]">
      <div className="bg-forest text-white [&_:focus-visible]:outline-orange" style={{ clipPath: tear }}>
        <div className="wrap grid items-center gap-x-14 gap-y-10 py-[calc(var(--section-y)+28px)] lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] xl:gap-x-24">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-bold text-green-light sm:text-sm">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
              {about.area} · {t.since} {about.since}
            </p>
            <h2 id="about-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold">
              {about.title} <Underline className="fill-orange">{about.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[36em] text-[15px] text-white/80 sm:text-base">{about.text}</p>

            <p className="mt-6 max-w-[36em] rounded-2xl bg-white/[.07] px-4 py-3.5 text-[13.5px] leading-relaxed text-white/80 ring-1 ring-white/10 sm:px-5 sm:text-[14.5px]">
              <b className="font-bold text-white">{about.serves.title}</b> {about.serves.text}
            </p>
          </div>

          <Collage about={about} />
        </div>
      </div>
    </section>
  )
}

// House in a light box cut at its base; only the tree rises above it.
// Behind it a sun, hills and birds; its shadow falls on the box.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const rise = cn('w-full transition-[translate] duration-[1.4s] ease-soft', !seen && 'motion-safe:translate-y-[9%]')

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[360px] [--r:22px] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[41.7%] bottom-0 overflow-hidden rounded-(--r) bg-paper shadow-[0_34px_60px_-28px_rgb(0_0_0/0.75)]"
      >
        <Scene />
        <Birds className="absolute top-[9%] right-[6%] w-[24%] text-forest/40" />
      </div>

      {/* shadow on the box only */}
      <div aria-hidden="true" className="absolute inset-0 px-[7%] [clip-path:inset(41.7%_0_0_0_round_var(--r))]">
        <div className="origin-bottom scale-x-[1.07] opacity-30 blur-[8px] brightness-0 [mask-image:linear-gradient(to_top,black_10%,transparent_75%)]">
          <img src={about.image.src} alt="" width={900} height={972} loading="lazy" className={rise} />
        </div>
      </div>

      <div className="relative px-[7%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img src={about.image.src} alt={about.image.alt} width={900} height={972} loading="lazy" className={rise} />
      </div>
    </div>
  )
}

// After the rain: a rainbow behind the house, the sun in a corner, two hills it stands on
function Scene() {
  const rays = Array.from({ length: 12 }, (_, i) => (i * 360) / 12)
  const bows = [
    ['stroke-coral', 172],
    ['stroke-mustard', 158],
    ['stroke-mint', 144],
  ] as const
  return (
    <svg viewBox="0 0 400 216" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      <g fill="none" strokeWidth="9" strokeLinecap="round" opacity="0.6">
        {bows.map(([tone, r]) => (
          <path key={r} d={`M${200 - r} 216A${r} ${r} 0 0 1 ${200 + r} 216`} className={tone} />
        ))}
      </g>
      <g className="stroke-orange" strokeWidth="2" strokeLinecap="round" opacity="0.7">
        {rays.map((deg) => (
          <line key={deg} x1="62" y1="44" x2="62" y2="12" transform={`rotate(${deg} 62 44)`} strokeDasharray="0.1 6" />
        ))}
      </g>
      <circle cx="62" cy="44" r="15" className="fill-orange" />
      <path d="M0 170C62 146 118 152 186 166S306 142 400 158V216H0Z" className="fill-green-light" opacity="0.55" />
      <path d="M0 194C78 174 150 186 228 192S340 174 400 186V216H0Z" className="fill-mint" opacity="0.65" />
    </svg>
  )
}
