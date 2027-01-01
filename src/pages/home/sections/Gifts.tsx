import ExtraTile from '@/components/giving/ExtraTile'
import GiftCard from '@/components/giving/GiftCard'
import GivingBox from '@/components/giving/GivingBox'
import OtherAmount from '@/components/giving/OtherAmount'
import StickyGive from '@/components/giving/StickyGive'
import DrawnHeart from '@/components/shared/DrawnHeart'
import { useGiving } from '@/hooks/useGiving'
import { useLocale } from '@/i18n/locale'
import { money, percentOf } from '@/lib/utils'
import type { SendGift } from '@/services/gifts'
import type { GiftsContent } from '@/types/content'

type Props = { content: GiftsContent; eid: string; onGive: SendGift } // eid: first day of Eid, YYYY-MM-DD

// All the giving in one place: the main gifts, any amount, small extras, and the envelope that collects them
export default function Gifts({ content, eid, onGive }: Props) {
  const { title, text, currency, list, other, extras } = content
  const { t } = useLocale()
  const giving = useGiving([...list, ...extras.list], onGive)
  const { counts, setCount, total } = giving
  const percents = list.map(({ raised, target }) => percentOf(raised, target))
  const closest = Math.max(...percents.filter((percent) => percent < 100))

  return (
    <section id="gifts" aria-labelledby="gifts-title" className="section-y bg-shade">
      <form onSubmit={giving.submit} noValidate className="wrap">
        <h2 id="gifts-title" className="text-[clamp(1.5625rem,2.9vw,2.25rem)] leading-[1.35] font-bold text-green en:leading-[1.15]">
          {title}
          {'\u00a0'}
          <DrawnHeart className="align-[-0.12em]" />
        </h2>
        <p className="mt-1.5 text-base/[1.8] text-pretty text-ink/80 en:leading-[1.65]">{text}</p>

        <div className="mt-6 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_21.5rem]">
          <div>
            <ul className="grid grid-cols-2 gap-3.5 sm:gap-6">
              {list.map((gift, i) => (
                <li key={gift.id}>
                  <GiftCard
                    gift={gift}
                    currency={currency}
                    badge={percents[i] === 100 ? t.completed : percents[i] === closest ? t.closest : undefined}
                    count={counts[gift.id] ?? 0}
                    onCount={(count) => setCount(gift.id, count)}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-3.5 sm:mt-6">
              <OtherAmount
                {...other}
                ref={giving.otherRef}
                currency={currency}
                value={giving.other}
                error={giving.wrong === 'other' ? t.wrongAmount : undefined}
                onChange={giving.setOther}
              />
            </div>

            <fieldset className="mt-8">
              <legend className="text-[22px]/snug font-bold text-green">{extras.title}</legend>
              <p className="mt-0.5 text-base/relaxed text-ink/80">{extras.text}</p>
              <ul className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
                {extras.list.map((extra) => (
                  <li key={extra.id}>
                    <ExtraTile extra={extra} currency={currency} count={counts[extra.id] ?? 0} onCount={(count) => setCount(extra.id, count)} />
                  </li>
                ))}
              </ul>
            </fieldset>
          </div>

          <GivingBox
            id="your-gift"
            giving={giving}
            currency={currency}
            other={other.title}
            eid={eid}
            className="lg:sticky lg:top-[min(calc(var(--nav-h)+1rem),calc(100svh-var(--height,0px)-1rem))]"
          />
        </div>
      </form>
      {total > 0 && <StickyGive total={money(total, currency)} box="your-gift" />}
    </section>
  )
}
