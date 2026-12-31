import Window from '@/components/campaign/Window'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/utils'
import type { Campaign } from '@/types/content'

type Props = { campaign: Campaign; currency: string }

// Campaign card: a window that opens on the photo when it comes into view, then the title, the progress and the button
export default function CampaignCard({ campaign, currency }: Props) {
  const { t } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.45)
  const { title, text, photo, raised, target, give } = campaign
  const percent = Math.min(100, Math.round((raised / target) * 100))

  return (
    <article ref={ref} className="group/card relative flex h-full flex-col">
      {/* the sheet of the card starts behind the window */}
      <div className="absolute inset-x-0 top-[20%] bottom-0 rounded-3xl bg-white shadow-cast" />

      <div className="relative mx-auto w-[80%]">
        <Window open={seen}>
          <img src={photo.src} alt={photo.alt} width={640} height={720} loading="lazy" className="size-full object-cover" />
        </Window>
      </div>

      <div className="relative flex flex-1 flex-col px-5 pt-4 pb-5">
        <h3 className="text-xl/snug font-bold text-night">{title}</h3>
        <p className="mt-1 text-[15px]/relaxed text-ink/80">{text}</p>

        {/* at the bottom, so the cards of a row line up */}
        <div className="mt-auto pt-4">
          <p className="flex items-baseline justify-between text-sm text-ink/80">
            <span>
              {t.raised}{' '}
              <b dir="ltr" className="inline-block text-base font-bold text-ink">
                {money(raised, currency)}
              </b>{' '}
              {t.of}{' '}
              <span dir="ltr" className="inline-block">
                {money(target, currency)}
              </span>
            </span>
            <b className="font-bold text-ink">{percent}%</b>
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-gold transition-[width] delay-500 duration-1000 ease-soft motion-reduce:transition-none"
              style={{ width: seen ? `${percent}%` : 0 }}
            />
          </div>
          <Button href={give.href} className="mt-4 h-13 w-full justify-between">
            {give.label}
          </Button>
        </div>
      </div>
    </article>
  )
}
