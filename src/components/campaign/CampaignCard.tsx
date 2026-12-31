import LightsProgress from '@/components/campaign/LightsProgress'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/utils'
import type { Campaign } from '@/types/content'

type Props = { campaign: Campaign; currency: string }

// Campaign card: photo, progress as a string of lights under it, title, sums and a button
export default function CampaignCard({ campaign, currency }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.45)
  const { title, text, photo, raised, target, give } = campaign
  const percent = Math.min(100, Math.floor((raised / target) * 100))

  return (
    <article ref={ref} className="group/card flex h-full flex-col rounded-3xl bg-white p-2.5 shadow-cast">
      <div className="overflow-hidden rounded-2xl">
        <img
          src={photo.src}
          alt={photo.alt}
          width={840}
          height={560}
          loading="lazy"
          className="aspect-3/2 w-full object-cover transition-[scale] duration-700 ease-soft group-hover/card:scale-[1.03]"
        />
      </div>
      <LightsProgress percent={percent} on={seen} />

      <div className="flex flex-1 flex-col px-2.5 pt-2.5 pb-2.5">
        <h3 className="text-xl/snug font-bold text-green">{title}</h3>
        <p className="mt-1 text-[15px]/relaxed text-ink/80">{text}</p>

        {/* at the bottom, so the cards of a row line up */}
        <div className="mt-auto pt-4">
          <p className="flex items-baseline justify-between text-[15px] text-ink/80">
            <span>
              {t.raised}{' '}
              <b dir="ltr" className="inline-block text-lg/none font-bold text-ink">
                {money(raised, currency)}
              </b>{' '}
              {t.of}{' '}
              <span dir="ltr" className="inline-block">
                {money(target, currency)}
              </span>
            </span>
            <b className="text-lg/none font-bold text-green">{percent}%</b>
          </p>
          <Button href={give.href} className="mt-3.5 h-13 w-full justify-between">
            {give.label}
          </Button>
        </div>
      </div>
    </article>
  )
}
