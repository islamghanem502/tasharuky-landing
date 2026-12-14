import type { ReactNode } from 'react'
import { ArrowLeft, LockSimple, Receipt, SealCheck, Users } from '@phosphor-icons/react'
import type { Campaign, Campaigns as CampaignsContent, IconName } from '@/types/content'
import Underline from '@/components/brand/Underline'
import BrandIcon from '@/components/shared/BrandIcon'
import Button from '@/components/shared/Button'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { money, number } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { campaigns: CampaignsContent; giving: string }

// bar color by what the campaign gives
const tones: Partial<Record<IconName, string>> = { water: 'bg-mint', food: 'bg-mustard', support: 'bg-coral' }
const tone = (c: Campaign) => tones[c.icon] ?? 'bg-green-light'

const pct = (c: Campaign) => Math.min(100, Math.round((c.raised / c.target) * 100))
const usd = (n: number) => money(Math.round(n))
const page = (giving: string, c: Campaign) => `${giving}/campaign/${c.id}`

// whole days until the last day; 0 once it has passed
function daysLeft(ends?: string) {
  if (!ends) return 0
  return Math.max(0, Math.ceil((new Date(ends).getTime() - Date.now()) / 864e5))
}

const slot = 'w-[84%] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none'
const shadow = 'shadow-[0_2px_6px_rgb(7_58_47/0.05),0_30px_60px_-32px_rgb(7_58_47/0.55)]'

// Open campaigns from the giving platform: the one nearest its goal large, the rest as cards under it.
// Every button goes to the platform, where the payment happens.
export default function Campaigns({ campaigns, giving }: Props) {
  const lead = campaigns.open.reduce((a, b) => (pct(b) > pct(a) ? b : a))
  const rest = campaigns.open.filter((c) => c !== lead)

  return (
    <section id="campaigns" aria-labelledby="campaigns-title" className="section-y bg-white">
      <div className="wrap">
        <p className="flex items-center gap-2 text-[13px] font-bold text-clay sm:text-sm">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
          {campaigns.lead}
        </p>
        <h2 id="campaigns-title" className="mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
          {campaigns.title} <Underline className="fill-orange">{campaigns.accent}</Underline>
        </h2>
        <p className="mt-4 max-w-[36em] text-[15px] text-muted sm:text-base">{campaigns.text}</p>

        <Featured c={lead} giving={giving} />

        {/* phones: a row that scrolls sideways; wider screens: a grid */}
        <ul className="no-scrollbar relative -mx-(--gutter) mt-5 flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pt-1 pb-10 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 lg:grid-cols-3 lg:gap-6">
          {rest.map((c) => (
            <li key={c.id} className={slot}>
              <Card c={c} giving={giving} />
            </li>
          ))}
          <li className={cn(slot, rest.length % 2 === 0 && 'sm:col-span-2 lg:col-span-1')}>
            <More giving={giving} />
          </li>
        </ul>
      </div>
    </section>
  )
}

// Progress bar that fills when seen; a real <progress> for screen readers
function Bar({ value, label, className, fill, children }: { value: number; label: string; className: string; fill: string; children?: ReactNode }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.6)
  return (
    <div ref={ref} className="relative">
      <progress className="sr-only" value={value} max={100} aria-label={label} />
      <div aria-hidden="true" className={cn('relative overflow-hidden rounded-full', className)}>
        <div
          className={cn('h-full rounded-full transition-[width] duration-[1.2s] ease-soft motion-reduce:transition-none', fill)}
          style={{ width: seen ? `${value}%` : 0 }}
        />
        {children && <b className="absolute inset-0 grid place-items-center text-[13px] text-forest">{children}</b>}
      </div>
    </div>
  )
}

// The open campaign nearest its goal, large on the dark green
function Featured({ c, giving }: { c: Campaign; giving: string }) {
  const { t } = useLocale()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const to = page(giving, c)

  return (
    <article
      className={cn(
        'mt-8 grid overflow-hidden rounded-[32px] bg-forest text-white [&_:focus-visible]:outline-orange sm:mt-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]',
        shadow,
      )}
    >
      <div className="relative min-h-[240px] sm:min-h-[300px]">
        <img src={c.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        {days > 0 && <span className="absolute start-4 top-4 rounded-full bg-orange px-3 py-1 text-xs font-bold text-forest-deep">{t.daysLeft(days)}</span>}
      </div>

      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <p className="flex items-center gap-2 text-sm font-bold text-green-light">
          <BrandIcon name={c.icon} size={20} />
          {t.category[c.category]}
        </p>
        <h3 className="mt-2 text-[clamp(1.4rem,2.4vw,2rem)] leading-snug font-bold">
          <a href={to} className="transition-colors hover:text-green-light">
            {c.title}
          </a>
        </h3>
        {c.virtue && (
          <p className="mt-3">
            <span className="font-naskh text-lg font-bold text-green-light">{t.quote(c.virtue.text)}</span>
            <span className="mt-1 block text-xs text-white/55">{c.virtue.source}</span>
          </p>
        )}

        <div className="mt-auto pt-7">
          <p className="flex items-baseline justify-between gap-3">
            <b className="text-[44px] leading-none tabular-nums" dir="ltr">
              {v}%
            </b>
            <span className="text-sm text-white/70">
              <b className="text-white">{usd(c.raised)}</b> {t.of} {usd(c.target)}
            </span>
          </p>
          <Bar value={v} label={t.raisedFor(c.title)} className="mt-3 h-4 bg-white/15" fill="bg-orange" />
          {c.donors !== undefined && (
            <p className="mt-3 flex items-center gap-1.5 text-[13px] text-white/70">
              <Users aria-hidden="true" className="size-4" />
              {t.contributors(number(c.donors))}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={`${to}/donation`}>
              {t.contributeNow}
              <span className="sr-only">: {c.title}</span>
            </Button>
            <a
              href={to}
              className="text-[15px] font-semibold underline decoration-white/35 decoration-[1.5px] underline-offset-[8px] transition-colors hover:decoration-orange"
            >
              {t.details}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

// Another open campaign: photo to the edges, thick bar, and the contribute tab set in its lower corner
function Card({ c, giving }: { c: Campaign; giving: string }) {
  const { t } = useLocale()
  const v = pct(c)
  const days = daysLeft(c.ends)
  const to = page(giving, c)

  return (
    <article
      className={cn(
        'flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-forest/[.05] transition-[translate,box-shadow] duration-300 ease-soft hover:-translate-y-1',
        shadow,
      )}
    >
      <div className="relative">
        <img src={c.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
        {days > 0 && <span className="absolute start-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-forest shadow-sm">{t.daysLeft(days)}</span>}
      </div>

      <div className="flex flex-1 flex-col px-5 pt-5 sm:px-6">
        <p className="flex items-center gap-1.5 text-[13px] font-bold text-green-ink">
          <BrandIcon name={c.icon} size={18} />
          {t.category[c.category]}
        </p>
        <h3 className="mt-1.5 line-clamp-2 text-lg leading-snug font-bold text-forest">
          <a href={to} className="transition-colors hover:text-green-ink">
            {c.title}
          </a>
        </h3>

        <div className="mt-auto pt-5">
          <Bar value={v} label={t.raisedFor(c.title)} className="h-7 bg-forest/[.07]" fill={tone(c)}>
            <span dir="ltr">{v}%</span>
          </Bar>
          <p className="mt-3 flex justify-between gap-3 text-[13px] text-muted">
            <span>
              {t.raised} <b className="text-forest">{usd(c.raised)}</b>
            </span>
            <span>
              {t.goal} <b className="text-forest">{usd(c.target)}</b>
            </span>
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        {c.donors !== undefined && (
          <p className="flex items-center gap-1.5 ps-5 pb-4 text-[13px] text-muted sm:ps-6">
            <Users aria-hidden="true" className="size-4" />
            {t.contributors(number(c.donors))}
          </p>
        )}
        <a
          href={`${to}/donation`}
          className="relative ms-auto inline-flex h-14 shrink-0 items-center gap-2.5 rounded-ss-[26px] bg-orange ps-6 pe-5 text-[15px] font-bold text-forest-deep transition-colors duration-300 hover:bg-forest hover:text-white"
        >
          {t.contributeNow}
          <span className="sr-only">: {c.title}</span>
          <ArrowLeft aria-hidden="true" weight="bold" className="size-[18px] ltr:rotate-180" />
        </a>
      </div>
    </article>
  )
}

// Last card: the platform's promises and a way to all campaigns
function More({ giving }: { giving: string }) {
  const { t } = useLocale()
  const icons = [SealCheck, LockSimple, Receipt]

  return (
    <div className="flex h-full flex-col rounded-[28px] bg-paper p-6 sm:p-7">
      <p className="text-lg leading-snug font-bold text-forest">{t.more}</p>
      <ul className="mt-5 mb-7 grid gap-3.5">
        {t.trust.map((label, i) => {
          const Icon = icons[i]
          return (
            <li key={label} className="flex items-center gap-3 text-[15px] font-semibold text-forest">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white shadow-[0_6px_16px_-10px_rgb(1_34_25/0.5)]">
                <Icon aria-hidden="true" weight="duotone" className="size-[22px] text-green-ink" />
              </span>
              {label}
            </li>
          )
        })}
      </ul>
      <Button href={`${giving}/campaigns`} variant="outline" small className="mt-auto self-start">
        {t.allCampaigns}
      </Button>
    </div>
  )
}
