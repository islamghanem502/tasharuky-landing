import type { CSSProperties } from 'react'
import { Quotes } from '@phosphor-icons/react'
import type { Vision as VisionContent } from '@/types/content'
import BrandIcon from '@/components/shared/BrandIcon'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { cn } from '@/lib/utils'

type Props = { vision: VisionContent }

// Vision statement, then the four goals
export default function Vision({ vision }: Props) {
  const { ref, seen } = useInView<HTMLOListElement>(0.3)
  const { t } = useLocale()

  return (
    <section id="vision" aria-labelledby="vision-title" className="section-y bg-teal-pale">
      <div className="wrap">
        <div className="mx-auto max-w-[44rem] text-center">
          <Quotes aria-hidden="true" weight="fill" className="mx-auto size-9 text-orange ltr:rotate-180 sm:size-11" />
          <h2 id="vision-title" className="mt-2 text-[13px] font-bold text-orange-ink sm:text-sm">
            {t.vision}
          </h2>
          <p className="mt-2 text-[clamp(1.3rem,2.5vw,2rem)] leading-[1.6] font-bold text-balance text-forest">{vision.text}</p>
        </div>

        <h3 className="mt-10 flex items-center gap-4 text-[15px] font-bold text-forest before:h-px before:flex-1 before:bg-forest/10 after:h-px after:flex-1 after:bg-forest/10 sm:mt-14 sm:gap-6 sm:text-lg">
          {vision.goalsTitle}
        </h3>

        <ol ref={ref} className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {vision.goals.map((g, i) => (
            <li
              key={g.id}
              style={{ '--d': `${i * 0.1}s` } as CSSProperties}
              className={cn(
                'relative flex items-start gap-4 rounded-[20px] bg-white p-5 shadow-[0_1px_2px_rgb(7_58_47/0.06),0_14px_30px_-20px_rgb(7_58_47/0.4)] transition-[opacity,translate] delay-(--d) duration-700 ease-soft sm:block sm:p-6',
                !seen && 'motion-safe:translate-y-4 motion-safe:opacity-0',
              )}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-pale sm:size-12">
                <BrandIcon name={g.icon} className="size-6 text-forest sm:size-[26px]" />
              </span>
              <span
                aria-hidden="true"
                className="absolute end-5 top-5 text-[22px] leading-none font-bold text-transparent [-webkit-text-stroke:1.2px_var(--color-teal)] sm:end-6 sm:top-6 sm:text-[26px]"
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
    </section>
  )
}
