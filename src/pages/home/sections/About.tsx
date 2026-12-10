import type { About as AboutContent, Goal } from '@/types/content'
import Underline from '@/components/brand/Underline'

type Props = { about: AboutContent; goals: Goal[] }

// Who we are: the association's own text and vision beside a field photo, then its four goals.
export default function About({ about, goals }: Props) {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-cream">
      <div className="wrap">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <h2 id="about-title" className="font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
              {about.title} <Underline className="fill-soil">{about.accent}</Underline>
            </h2>
            <p className="mt-4 max-w-[36em] text-[15px] text-ink/80 sm:text-base">{about.text}</p>

            <figure className="mt-6 rounded-[18px] bg-white px-5 py-4 shadow-soft sm:px-6 sm:py-5">
              <figcaption className="font-display text-[15px] font-bold text-rust">رؤيتنا</figcaption>
              <blockquote className="mt-1 text-[14.5px] text-ink/85 sm:text-[15px]">{about.vision}</blockquote>
            </figure>
          </div>

          {/* photo with a small white card for where and since when */}
          <div className="relative pb-5 lg:pb-0">
            <img
              src={about.image.src}
              alt={about.image.alt}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[22px] object-cover shadow-[0_24px_48px_-26px_rgb(7_58_47/0.6)] sm:aspect-[16/9] sm:rounded-[26px] lg:aspect-[4/3]"
            />
            <p className="absolute right-4 bottom-0 rounded-2xl bg-white px-4 py-3 shadow-lift sm:right-6 lg:-bottom-6">
              <span className="block text-xs text-muted">منذ</span>
              <b className="block font-display text-[26px] leading-tight text-forest">{about.since}</b>
              <span className="block text-[13px] font-medium text-ink/80">{about.area}</span>
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 lg:mt-16">
          <h3 className="font-display text-xl font-bold text-forest sm:text-2xl">{about.goalsTitle}</h3>
          <ol className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {goals.map((g, i) => (
              <li key={g.id} className="flex gap-4 rounded-[20px] bg-white p-4 shadow-soft sm:block sm:p-5">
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
