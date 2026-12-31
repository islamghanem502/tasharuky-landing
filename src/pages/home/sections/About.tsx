import Button from '@/components/shared/Button'
import Picture from '@/components/shared/Picture'
import Seal from '@/components/shared/Seal'
import { count } from '@/lib/utils'
import type { AboutContent } from '@/types/content'

type Props = { content: AboutContent }

// Who is behind the campaigns: a photo with the seal of the organization, two lines and three figures
export default function About({ content }: Props) {
  const { title, text, photo, seal, figures, more } = content

  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="wrap grid items-center gap-x-[clamp(2rem,6vw,5.5rem)] gap-y-9 side:grid-cols-2">
        <div>
          <h2 id="about-title" className="text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-balance text-green en:leading-[1.15]">
            {title}
          </h2>
          <p className="mt-3 max-w-[34rem] text-[17px]/[1.9] text-pretty text-ink/80 en:leading-[1.7]">{text}</p>

          <dl className="mt-7 flex divide-x divide-line">
            {figures.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end px-[clamp(0.875rem,2.2vw,1.75rem)] first:ps-0 last:pe-0">
                <dt className="text-sm/relaxed text-ink/80">{label}</dt>
                <dd dir="ltr" className="text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold text-ink rtl:text-right">
                  {count(value)}
                </dd>
              </div>
            ))}
          </dl>

          {more && (
            <Button href={more.href} variant="quiet" className="mt-7 h-12">
              {more.label}
            </Button>
          )}
        </div>

        <div className="relative side:order-first">
          <Picture
            photo={photo}
            sizes="(min-width: 80rem) 556px, (min-width: 40rem) 45vw, 92vw"
            className="aspect-4/3 w-full rounded-[30px] object-cover shadow-cast"
          />
          {/* always on the left, away from the faces */}
          <Seal
            {...seal}
            className="absolute -bottom-7 left-3 w-[clamp(7.25rem,11vw,9.25rem)] drop-shadow-[4px_6px_5px_rgb(16_35_29/0.3)] sm:-left-4 md:-left-6"
          />
        </div>
      </div>
    </section>
  )
}
