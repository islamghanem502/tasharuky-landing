import type { About as AboutContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent }

// About: who we are and whom we serve, beside the olive tree
export default function About({ about }: Props) {
  const { t } = useLocale()

  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-white">
      <div className="wrap grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] xl:gap-x-24">
        <div>
          <p className="text-[13px] font-bold text-clay sm:text-sm">
            {about.area} · {t.since} {about.since}
          </p>
          <h2 id="about-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
            {about.title} <Underline className="fill-orange">{about.accent}</Underline>
          </h2>
          <p className="mt-4 max-w-[36em] text-[15px] text-ink/80 sm:text-base">{about.text}</p>

          <p className="mt-6 max-w-[36em] rounded-2xl bg-green-pale px-4 py-3.5 text-[13.5px] leading-relaxed text-ink/80 sm:px-5 sm:text-[14.5px]">
            <b className="font-bold text-forest">{about.serves.title}</b> {about.serves.text}
          </p>
        </div>

        <Collage about={about} />
      </div>
    </section>
  )
}

// House in a green box cut at its base; only the tree rises above it.
// Its shadow falls on the green, dark at the ground.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)
  const rise = cn('w-full transition-[translate] duration-[1.4s] ease-soft', !seen && 'motion-safe:translate-y-[9%]')

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[360px] [--r:22px] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none">
      {/* green box: light rays from behind the house */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[41.7%] bottom-0 overflow-hidden rounded-(--r) bg-forest bg-[radial-gradient(60%_75%_at_50%_58%,color-mix(in_oklab,var(--color-green)_45%,transparent),transparent_75%)] shadow-[inset_0_16px_24px_-18px_rgb(0_0_0/0.35),0_28px_50px_-28px_rgb(7_58_47/0.7)]"
      >
        <span className="absolute inset-0 bg-[repeating-conic-gradient(from_0deg_at_50%_62%,color-mix(in_oklab,var(--color-green)_22%,transparent)_0deg_4deg,transparent_4deg_10deg)] [mask-image:radial-gradient(circle_at_50%_62%,black_10%,transparent_80%)]" />
      </div>

      {/* shadow on the green only */}
      <div aria-hidden="true" className="absolute inset-0 px-[7%] [clip-path:inset(41.7%_0_0_0_round_var(--r))]">
        <div className="origin-bottom scale-x-[1.07] opacity-85 blur-[9px] brightness-0 [mask-image:linear-gradient(to_top,black_10%,transparent_80%)]">
          <img src={about.image.src} alt="" width={900} height={972} loading="lazy" className={rise} />
        </div>
      </div>

      <div className="relative px-[7%] [clip-path:inset(-20%_0_0_0_round_0_0_var(--r)_var(--r))]">
        <img src={about.image.src} alt={about.image.alt} width={900} height={972} loading="lazy" className={rise} />
      </div>
    </div>
  )
}
