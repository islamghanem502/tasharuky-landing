import { useLocale } from '@/i18n/locale'
import type { Campaign, StepsContent } from '@/types/content'

type Props = { campaign: Campaign; how: StepsContent }

const heading = 'text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.4] font-bold text-green'

// Text of a campaign, then the three steps of a gift
export default function Story({ campaign, how }: Props) {
  const { t } = useLocale()

  return (
    <article className="max-w-[42rem]">
      <h2 className={heading}>{t.story}</h2>
      <div className="mt-2 grid gap-3 text-[17px]/[1.95] text-pretty text-ink/85 en:leading-[1.75]">
        {campaign.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h2 className={`${heading} mt-8`}>{how.title}</h2>
      <ol className="mt-3 grid gap-4">
        {how.steps.map(({ title, text }, i) => (
          <li key={title} className="flex gap-4">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-yellow font-bold text-ink">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg/relaxed font-bold text-ink">{title}</h3>
              <p className="text-base/relaxed text-ink/80">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}
