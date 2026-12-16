import type { CSSProperties } from 'react'
import { Quotes } from '@phosphor-icons/react'
import type { Vision as VisionContent } from '@/types/content'
import BrandIcon from '@/components/shared/BrandIcon'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { vision: VisionContent }

// icon circle colors, the same as the figure cards under the hero
const tones = ['bg-mint', 'bg-mustard', 'bg-coral', 'bg-green-light']

// Vision statement beside the four goals
export default function Vision({ vision }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.3)
  const { t } = useLocale()

  return (
    <section id="vision" aria-labelledby="vision-title" className="section-y bg-green-pale">
      <div className="wrap grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center xl:gap-x-20">
        <div>
          <Quotes aria-hidden="true" weight="fill" className="size-10 text-orange ltr:rotate-180 sm:size-12" />
          <h2 id="vision-title" className="mt-3 flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
            {t.vision}
          </h2>
          <p className="mt-2 text-[clamp(1.4rem,2.6vw,2.15rem)] leading-[1.55] font-bold text-balance text-forest">{vision.text}</p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-forest sm:text-xl">{vision.goalsTitle}</h3>
          <ol ref={ref} className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-5">
            {vision.goals.map((g, i) => (
              <li
                key={g.id}
                style={{ '--d': `${i * 0.1}s` } as CSSProperties}
                className={cn(
                  'relative flex items-start gap-4 rounded-[28px] bg-white p-5 shadow-[0_2px_6px_rgb(7_58_47/0.05),0_30px_60px_-32px_rgb(7_58_47/0.5)] transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:block sm:p-6',
                  !seen && 'motion-safe:translate-y-4 motion-safe:opacity-0',
                )}
              >
                <span className={cn('grid size-12 shrink-0 place-items-center rounded-full sm:size-14', tones[i % tones.length])}>
                  <span className="grid size-9 place-items-center rounded-full bg-white sm:size-10">
                    <BrandIcon name={g.icon} className="size-5 text-forest sm:size-[22px]" />
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute end-5 top-5 text-[22px] leading-none font-bold text-transparent [-webkit-text-stroke:1.2px_var(--color-green)] sm:end-6 sm:top-6 sm:text-[28px]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="max-sm:pe-8">
                  <h4 className="text-[17px] font-bold text-forest sm:mt-4 sm:text-lg">{g.title}</h4>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted sm:mt-1.5 sm:text-sm">{g.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
