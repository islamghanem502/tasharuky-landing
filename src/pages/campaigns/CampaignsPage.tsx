import { useSearchParams } from 'react-router'
import { ArrowsDownUp, CaretDown, CaretLeft, MagnifyingGlass } from '@phosphor-icons/react'
import type { Campaign, CampaignsPage as PageContent, IconName, SiteContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import CampaignCard from '@/components/campaign/CampaignCard'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteHeader from '@/components/layout/SiteHeader'
import BrandIcon from '@/components/shared/BrandIcon'
import { usePaths } from '@/hooks/usePaths'
import { useLocale } from '@/i18n/locale'
import { left, pct, usd } from '@/lib/campaign'
import { number } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { site: SiteContent; page: PageContent; list: Campaign[] }

type Field = Campaign['category']
type Sort = 'near' | 'ending' | 'need'

const sorts: Sort[] = ['near', 'ending', 'need']
const fieldIcon: Record<Field, IconName> = { food: 'food', health: 'health' }

const order: Record<Sort, (a: Campaign, b: Campaign) => number> = {
  near: (a, b) => pct(b) - pct(a),
  ending: (a, b) => (a.ends ?? '9999').localeCompare(b.ends ?? '9999'), // no end date last
  need: (a, b) => left(b) - left(a),
}

// Search ignores case, diacritics, hamza forms, ta marbuta and alif maqsura
const fold = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/\p{M}|\u0640/gu, '') // marks and tatweel
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .trim()

// All open campaigns, with field, search and sort kept in the address so a view can be shared
export default function CampaignsPage({ site, page, list }: Props) {
  const { t } = useLocale()
  const [params, setParams] = useSearchParams()
  const fields = [...new Set(list.map((c) => c.category))]
  const field = fields.find((f) => f === params.get('field'))
  const sort = sorts.find((s) => s === params.get('sort')) ?? 'near'
  const q = params.get('q') ?? ''

  const set = (key: string, value?: string) =>
    setParams(
      (p) => {
        if (value) p.set(key, value)
        else p.delete(key)
        return p
      },
      { replace: true },
    )

  const words = fold(q).split(/\s+/).filter(Boolean)
  const shown = list
    .filter((c) => !field || c.category === field)
    .filter((c) => words.every((w) => fold(c.title).includes(w)))
    .sort(order[sort])

  return (
    <>
      <SiteHeader site={site} current="#campaigns" />
      <main>
        <Intro page={page} list={list} />

        <section id="campaigns" aria-label={t.campaigns} className="bg-white pb-(--section-y)">
          <div className="wrap">
            <Toolbar
              fields={fields.map((f) => ({ id: f, count: list.filter((c) => c.category === f).length }))}
              total={list.length}
              field={field}
              q={q}
              onField={(f) => set('field', f)}
              onSearch={(v) => set('q', v)}
            />

            <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
              <Count n={shown.length} />
              <SortBy sort={sort} onSort={(s) => set('sort', s === 'near' ? undefined : s)} />
            </div>

            {shown.length > 0 ? (
              <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {shown.map((c) => (
                  <li key={c.id}>
                    <CampaignCard c={c} heading="h2" />
                  </li>
                ))}
              </ul>
            ) : (
              <Empty onReset={() => setParams({}, { replace: true })} />
            )}
          </div>
        </section>
      </main>
      <SiteFooter site={site} current="#campaigns" />
    </>
  )
}

// Breadcrumb, title and the totals of what is open
function Intro({ page, list }: { page: PageContent; list: Campaign[] }) {
  const { t } = useLocale()
  const paths = usePaths()
  const raised = list.reduce((sum, c) => sum + c.raised, 0)
  const donors = list.reduce((sum, c) => sum + (c.donors ?? 0), 0)
  const figures = [
    { value: number(list.length), label: t.openCampaigns },
    { value: usd(raised), label: t.raisedSoFar },
    { value: number(donors), label: t.contributorsLabel },
  ]

  return (
    <section
      id="top"
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden bg-paper pt-[calc(var(--nav-top)+var(--nav-h)+28px)] pb-20 sm:pt-[calc(var(--nav-top)+var(--nav-h)+40px)] sm:pb-24"
    >
      {/* faint drops, a soft green light from the end corner */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-drops [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_0%_0%,color-mix(in_oklab,var(--color-green-light)_30%,transparent),transparent_70%)] ltr:bg-[radial-gradient(50%_80%_at_100%_0%,color-mix(in_oklab,var(--color-green-light)_30%,transparent),transparent_70%)]"
      />

      <div className="wrap">
        <nav aria-label={t.breadcrumb}>
          <ol className="flex items-center gap-1.5 text-[13px] text-muted sm:text-sm">
            <li>
              <a href={paths.home} className="underline-offset-4 transition-colors hover:text-forest hover:underline">
                {t.home}
              </a>
            </li>
            <li aria-hidden="true">
              <CaretLeft weight="bold" className="size-3 ltr:rotate-180" />
            </li>
            <li aria-current="page" className="font-semibold text-forest">
              {t.campaigns}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid items-end gap-8 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-bold text-green-ink sm:text-sm">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-green" />
              {page.lead}
            </p>
            <h1 id="page-title" className="mt-2 text-[clamp(1.9rem,4vw,3rem)] leading-tight font-bold text-balance text-forest">
              {page.title} <Underline className="fill-green-light">{page.accent}</Underline>
            </h1>
            <p className="mt-4 max-w-[36em] text-[15px] text-muted sm:text-base">{page.text}</p>
          </div>

          <dl className="grid grid-cols-3 rounded-[22px] bg-white py-4 shadow-soft ring-1 ring-forest/5 sm:py-5">
            {figures.map((f, i) => (
              <div key={f.label} className={cn('flex flex-col-reverse px-3 text-center sm:px-7', i > 0 && 'border-s border-line')}>
                <dt className="mt-1 text-xs text-muted sm:text-[13px]">{f.label}</dt>
                <dd className="text-lg font-bold text-forest tabular-nums sm:text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

type ToolbarProps = {
  fields: { id: Field; count: number }[]
  total: number
  field?: Field
  q: string
  onField: (f?: Field) => void
  onSearch: (q: string) => void
}

const box = 'h-11 rounded-full text-[14.5px] text-forest ring-1 ring-forest/10 ring-inset transition-shadow hover:ring-forest/25'

// Field chips and search in one bar over the intro's edge
function Toolbar({ fields, total, field, q, onField, onSearch }: ToolbarProps) {
  const { t } = useLocale()

  return (
    <div className="relative -mt-10 flex flex-col gap-3 rounded-[24px] bg-white p-3 shadow-lift ring-1 ring-forest/5 sm:p-4 lg:flex-row lg:items-center">
      <fieldset className="flex flex-wrap gap-1.5 sm:gap-2">
        <legend className="sr-only">{t.filterField}</legend>
        <Chip on={!field} label={t.all} count={total} onClick={() => onField()} />
        {fields.map((f) => (
          <Chip key={f.id} on={field === f.id} icon={fieldIcon[f.id]} label={t.category[f.id]} count={f.count} onClick={() => onField(f.id)} />
        ))}
      </fieldset>

      <label className="relative lg:ms-auto lg:w-72">
        <span className="sr-only">{t.search}</span>
        <MagnifyingGlass aria-hidden="true" weight="bold" className="pointer-events-none absolute start-4 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={q}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={t.search}
          className={cn(box, 'w-full bg-paper ps-11 pe-4 placeholder:text-muted')}
        />
      </label>
    </div>
  )
}

// Sort order, a native list for every device
function SortBy({ sort, onSort }: { sort: Sort; onSort: (s: Sort) => void }) {
  const { t } = useLocale()
  return (
    <label className="relative shrink-0">
      <span className="sr-only">{t.sortBy}</span>
      <ArrowsDownUp aria-hidden="true" weight="bold" className="pointer-events-none absolute start-4 top-1/2 size-[18px] -translate-y-1/2 text-green-ink" />
      <select
        value={sort}
        onChange={(e) => onSort(e.target.value as Sort)}
        className={cn(box, 'cursor-pointer appearance-none bg-white ps-11 pe-10 font-semibold')}
      >
        {sorts.map((s) => (
          <option key={s} value={s}>
            {t.sorts[s]}
          </option>
        ))}
      </select>
      <CaretDown aria-hidden="true" weight="bold" className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-forest" />
    </label>
  )
}

type ChipProps = { on: boolean; icon?: IconName; label: string; count: number; onClick: () => void }

// One field to show; dark green when picked
function Chip({ on, icon, label, count, onClick }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[14px] font-semibold whitespace-nowrap transition-colors duration-200 sm:h-11 sm:pe-2 sm:text-[14.5px]',
        icon ? 'sm:ps-3.5' : 'sm:ps-5',
        on ? 'bg-forest text-white' : 'bg-white text-forest ring-1 ring-forest/15 ring-inset hover:bg-green-pale',
      )}
    >
      {icon && <BrandIcon name={icon} size={20} className="max-sm:hidden" />}
      {label}
      {/* icon and count from tablets up, so phones keep the chips on one line */}
      <span className={cn('hidden h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs tabular-nums sm:grid', on ? 'bg-white/15' : 'bg-forest/[.06]')}>
        {count}
      </span>
    </button>
  )
}

// How many are shown, read out when it changes
function Count({ n }: { n: number }) {
  const { t } = useLocale()
  return <output className="text-sm font-semibold text-muted">{t.found(n)}</output>
}

// Nothing matches: say so and offer every campaign back
function Empty({ onReset }: { onReset: () => void }) {
  const { t } = useLocale()
  return (
    <div className="mt-4 rounded-[28px] bg-paper px-6 py-14 text-center">
      <span aria-hidden="true" className="mx-auto grid size-14 place-items-center rounded-full bg-white text-green-ink shadow-soft">
        <MagnifyingGlass weight="bold" className="size-6" />
      </span>
      <p className="mt-4 text-lg font-bold text-forest">{t.noResults}</p>
      <p className="mt-1 text-muted">{t.noResultsHint}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex h-11 items-center rounded-full bg-forest px-6 text-[15px] font-bold text-white transition-colors hover:bg-green-ink"
      >
        {t.showAll}
      </button>
    </div>
  )
}
