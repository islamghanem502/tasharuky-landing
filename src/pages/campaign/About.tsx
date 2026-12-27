import { ArrowLeft } from '@phosphor-icons/react'
import type { Campaign, CampaignDetails } from '@/types/content'
import VideoPlayer from '@/components/campaign/VideoPlayer'
import Link from '@/components/shared/Link'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { money } from '@/lib/format'

type Props = { campaign: Campaign; details: CampaignDetails; open: boolean }

const title = 'text-xl font-bold text-ink md:text-2xl'

// Campaign text: story, gift tiers (each one leads to checkout) and video
export default function About({ campaign, details, open }: Props) {
  const { t } = useLocale()
  const paths = usePaths()

  return (
    <article className="lg:col-start-1">
      <h2 className={title}>{t.about}</h2>
      <div className="mt-3 grid gap-3 text-[17px]/[1.95] text-pretty en:leading-[1.75]">
        {details.story.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {open && details.gifts && (
        <>
          <h2 className={`mt-8 ${title}`}>{t.giftsTitle}</h2>
          <ul className="mt-3 border-b border-line">
            {details.gifts.map((g) => (
              <li key={g.amount}>
                <Link
                  href={paths.contribute(campaign.id, { amount: g.amount })}
                  className="group/gift flex items-center gap-4 border-t border-line py-3.5 transition-colors hover:text-ink"
                >
                  <b className="min-w-16 text-xl font-bold text-crimson tabular-nums">{money(g.amount)}</b>
                  <span className="flex-1">{g.text}</span>
                  <ArrowLeft
                    aria-hidden="true"
                    weight="bold"
                    className="size-5 shrink-0 text-ink transition-transform duration-300 group-hover/gift:-translate-x-1 ltr:-scale-x-100 ltr:group-hover/gift:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {details.video && (
        <>
          <h2 className={`mt-8 mb-4 ${title}`}>{t.videoOf}</h2>
          <VideoPlayer id={details.video} title={`${t.videoOf}: ${campaign.title}`} poster={campaign.photo.src} />
        </>
      )}
    </article>
  )
}
