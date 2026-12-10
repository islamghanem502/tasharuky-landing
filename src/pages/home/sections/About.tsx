import type { About as AboutContent, Goal } from '@/types/content'
import Underline from '@/components/brand/Underline'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent; goals: Goal[] }

// Who we are: a short text and the vision beside the olive-tree collage, then the four goals.
export default function About({ about, goals }: Props) {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white pt-[calc(var(--section-y)/2)] pb-(--section-y)">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_420px] lg:gap-16 xl:grid-cols-[1fr_460px]">
          <div>
            <h2 id="about-title" className="font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
              {about.title} <Underline className="fill-soil">{about.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[34em] text-[15px] text-ink/80 sm:text-base">{about.text}</p>

            <figure className="mt-6 max-w-[34em] rounded-[18px] bg-paper px-5 py-4 sm:px-6 sm:py-5">
              <figcaption className="font-display text-[15px] font-bold text-rust">رؤيتنا</figcaption>
              <blockquote className="mt-1 text-[14.5px] text-ink/85 sm:text-[15px]">{about.vision}</blockquote>
            </figure>
          </div>

          <Collage about={about} />
        </div>

        <div className="mt-12 sm:mt-14 lg:mt-16">
          <h3 className="font-display text-xl font-bold text-forest sm:text-2xl">{about.goalsTitle}</h3>
          <ol className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {goals.map((g, i) => (
              <li key={g.id} className="flex gap-4 rounded-[20px] bg-paper p-4 sm:block sm:p-5">
                <span
                  aria-hidden="true"
                  className="font-display text-[28px] leading-none font-bold text-transparent [-webkit-text-stroke:1.3px_var(--color-soil)] sm:text-[36px]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="sm:mt-3">
                  <h4 className="font-display text-[17px] font-bold text-forest sm:text-lg">{g.title}</h4>
                  <p className="mt-1 text-[13.5px] text-muted sm:text-sm">{g.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// The cut-out rises out of a green box: the box covers the lower part of the image (top at 43.7%, where the
// image's house starts), and the image is clipped to the box's bottom corners so it emerges from inside it.
function Collage({ about }: { about: AboutContent }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.35)

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[380px] [--r:22px] sm:max-w-[420px] sm:[--r:28px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[43.7%] bottom-0 overflow-hidden rounded-(--r) bg-forest shadow-[0_28px_50px_-28px_rgb(7_58_47/0.7)]"
      >
        <div className="grain absolute inset-0" />
      </div>
      <div className="relative [clip-path:inset(0_round_0_0_var(--r)_var(--r))]">
        <img
          src={about.image.src}
          alt={about.image.alt}
          width={880}
          height={1028}
          loading="lazy"
          className={cn('w-full transition-[translate] duration-[1.4s] ease-soft', !seen && 'motion-safe:translate-y-[9%]')}
        />
      </div>
      <p className="absolute end-4 -bottom-5 rounded-2xl bg-white px-4 py-2.5 shadow-lift sm:end-6">
        <span className="block text-xs text-muted">منذ</span>
        <b className="block font-display text-2xl leading-tight text-forest">{about.since}</b>
        <span className="block text-[13px] font-medium text-ink/80">{about.area}</span>
      </p>
    </div>
  )
}
