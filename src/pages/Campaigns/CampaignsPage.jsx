import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Button from '../../components/Button'
import CampaignCard from '../../components/CampaignCard'
import Count from '../../components/Count'
import Footer from '../../components/Footer'
import Highlight from '../../components/Highlight'
import Navbar from '../../components/Navbar'
import TatreezBand from '../../components/TatreezBand'
import { campaigns, sectors } from '../../data/campaigns'
import { Flip, gsap, reduced, ScrollTrigger, useGSAP } from '../../lib/gsap'

const PAGE = 12 // cards shown at first, and added by "show more"

// Arabic written more than one way (hamza on alef, taa marbuta, alef maqsura, tashkeel) made the same,
// so a search finds a campaign however it is typed.
const plain = (s) =>
  s
    .toLowerCase()
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')

// "n campaigns" the way Arabic counts: حملة واحدة، حملتان، 3–10 حملات، 11 and up حملة
const howMany = (n) => {
  const b = (t) => <b className="font-extrabold text-ink tabular-nums">{t}</b>
  if (n === 1) return b('حملة واحدة')
  if (n === 2) return b('حملتان')
  return (
    <>
      {b(n)} {n % 100 >= 3 && n % 100 <= 10 ? 'حملات' : 'حملة'}
    </>
  )
}

const progress = (c) => c.raised / c.goal
const isDone = (c) => c.raised >= c.goal

const SORTS = [
  { id: 'suggested', label: 'المقترحة' }, // the site's own order
  { id: 'need', label: 'الأكثر احتياجًا', by: (a, b) => progress(a) - progress(b) },
  { id: 'close', label: 'الأقرب للاكتمال', by: (a, b) => isDone(a) - isDone(b) || progress(b) - progress(a) },
  { id: 'backers', label: 'الأكثر دعمًا', by: (a, b) => b.backers - a.backers },
]
const STATUSES = [
  { id: 'all', label: 'الكل' },
  { id: 'open', label: 'تحتاج دعمك' },
  { id: 'done', label: 'مكتملة' },
]

// what the header says, worked out from the list itself
const totals = {
  count: campaigns.length,
  done: campaigns.filter(isDone).length,
  raised: campaigns.reduce((sum, c) => sum + c.raised, 0),
}

const Search = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4.2-4.2" />
  </svg>
)

const chip =
  'inline-flex h-10 flex-none items-center gap-2 rounded-full border px-4 text-sm font-bold whitespace-nowrap transition-colors duration-200'

// Every campaign, in a tidy grid: search, choose a sector, show only those that still need support
// (or only the completed ones), and sort. The choices live in the address, so a filtered list can be
// shared. When the list changes, GSAP Flip moves the cards that stay to their new places and fades in
// the new ones.
export default function CampaignsPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const sector = params.get('sector') || ''
  const status = params.get('status') || 'all'
  const sort = params.get('sort') || 'suggested'
  const [shown, setShown] = useState(PAGE)
  const [text, setText] = useState(q) // what is in the search box, kept here so typing never waits for the list
  const root = useRef(null)
  const flip = useRef(null) // where the cards were, just before the list changed
  const chips = useRef(null)
  const [counted, setCounted] = useState(false)

  // open at the top (braces: scrollTo returns a promise in newer browsers, and an effect may only return a cleanup)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // on phones the sectors are a row you swipe: keep the chosen one in sight (also when the page opens
  // on a shared link with a sector already chosen)
  const firstChip = useRef(true)
  useEffect(() => {
    const row = chips.current
    const on = row?.querySelector('[aria-checked="true"]')
    if (!on || row.scrollWidth <= row.clientWidth) return
    const r = row.getBoundingClientRect()
    const c = on.getBoundingClientRect()
    if (c.left >= r.left + 16 && c.right <= r.right - 16) return
    row.scrollBy({ left: c.left + c.width / 2 - (r.left + r.width / 2), behavior: firstChip.current || reduced() ? 'instant' : 'smooth' })
    firstChip.current = false
  }, [sector])

  // change one choice (the rest stay), from the first page of results.
  // It starts from the address as it is now, not as it was at the last render: the router applies a
  // change a moment later, and two quick choices must not undo each other.
  const choose = (key, value, fallback = '') => {
    flip.current = Flip.getState('.campaign-card')
    const next = new URLSearchParams(window.location.search)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
    setShown(PAGE)
  }
  const clear = () => {
    flip.current = Flip.getState('.campaign-card')
    setText('')
    setParams({}, { replace: true, preventScrollReset: true })
    setShown(PAGE)
  }
  const more = () => {
    flip.current = Flip.getState('.campaign-card')
    setShown((n) => n + PAGE)
  }

  const list = useMemo(() => {
    // every word has to appear somewhere, in any order; "ال" at the start of a word is not required
    const words = plain(q)
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.replace(/^ال(?=..)/, ''))
    const found = campaigns.filter(
      (c) =>
        (!sector || c.sector === sector) &&
        (status === 'all' || (status === 'done' ? isDone(c) : !isDone(c))) &&
        words.every((w) => plain(`${c.name} ${c.text} ${c.sector}`).includes(w)),
    )
    const order = SORTS.find((s) => s.id === sort)?.by
    return order ? [...found].sort(order) : found
  }, [q, sector, status, sort])
  const visible = list.slice(0, shown)
  const filtered = q || sector || status !== 'all' || sort !== 'suggested'

  // the header comes in, and the first cards rise one after another
  useGSAP(
    () => {
      setCounted(true)
      if (reduced()) return
      gsap
        .timeline()
        .from('.page-in', { y: 16, opacity: 0, duration: 0.8, stagger: 0.08 })
        .from('.campaign-card', { y: 28, opacity: 0, duration: 0.8, stagger: 0.06, clearProps: 'transform,opacity' }, 0.25)
    },
    { scope: root },
  )

  // after the list changes: cards that stayed glide to their new places, new ones fade in
  useGSAP(
    () => {
      const state = flip.current
      flip.current = null
      if (!state) return
      if (reduced()) {
        ScrollTrigger.refresh()
        return
      }
      Flip.from(state, {
        targets: '.campaign-card',
        duration: 0.55,
        ease: 'power2.inOut',
        absolute: true,
        nested: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.15, stagger: 0.03 }),
        onComplete: () => ScrollTrigger.refresh(),
      })
    },
    { scope: root, dependencies: [list, shown] },
  )

  return (
    <div ref={root}>
      <title>كل الحملات — تشاركي</title>
      <TatreezBand />
      <Navbar />

      <main id="main">
        {/* the page's head: where you are, what this is, and what the list adds up to */}
        <header className="bg-surface pt-[calc(var(--nav-top)+var(--nav-h)+28px)] pb-[calc(48px+var(--sheet-r))] md:pt-[calc(var(--nav-top)+var(--nav-h)+48px)] md:pb-[calc(64px+var(--sheet-r))]">
          <div className="wrap-wide">
            <nav aria-label="مسار الصفحة" className="page-in flex items-center gap-2 text-sm text-muted">
              <Link to="/" className="transition-colors hover:text-ink">
                الرئيسية
              </Link>
              <span aria-hidden="true">‹</span>
              <span className="font-semibold text-ink" aria-current="page">
                الحملات
              </span>
            </nav>

            <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[40em]">
                <h1 className="page-in text-[34px] leading-[1.3] font-extrabold md:text-[46px]">
                  كل <Highlight delay={300}>الحملات</Highlight>
                </h1>
                <p className="page-in mt-3 text-base text-muted md:text-lg">
                  كل حملة هنا موثّقة. اختر القطاع الأقرب لقلبك، وتابع ما جُمع لها وما تبقّى حتى تكتمل.
                </p>
              </div>

              {/* three figures from the list itself */}
              <dl className="page-in grid flex-none grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-page/60 py-3">
                <div className="flex flex-col px-4 text-center md:px-6">
                  <dt className="text-xs font-semibold text-muted md:text-[13px]">حملة</dt>
                  <dd className="order-first text-xl font-extrabold tabular-nums md:text-2xl">
                    <Count to={totals.count} run={counted} />
                  </dd>
                </div>
                <div className="flex flex-col px-4 text-center md:px-6">
                  <dt className="text-xs font-semibold text-muted md:text-[13px]">اكتملت</dt>
                  <dd className="order-first text-xl font-extrabold text-teal-dark tabular-nums md:text-2xl">
                    <Count to={totals.done} run={counted} />
                  </dd>
                </div>
                <div className="flex flex-col px-4 text-center md:px-6">
                  <dt className="text-xs font-semibold text-muted md:text-[13px]">جُمعت لها</dt>
                  <dd className="order-first text-xl font-extrabold text-brick tabular-nums md:text-2xl" dir="ltr">
                    $<Count to={totals.raised} run={counted} duration={1800} />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <section className="sheet bg-page pt-8 pb-[calc(var(--section-y)+var(--sheet-r))] md:pt-10" aria-label="الحملات">
          <div className="wrap-wide">
            {/* ── the choices ── */}
            <div className="page-in grid gap-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <label className="relative flex h-12 items-center rounded-xl border border-line bg-surface ps-11 transition-[border-color,box-shadow] focus-within:border-teal focus-within:shadow-[0_0_0_4px_rgb(47_149_151/0.14)] md:w-[340px]">
                  <span className="pointer-events-none absolute start-4 text-muted">
                    <Search />
                  </span>
                  <span className="sr-only">ابحث في الحملات</span>
                  <input
                    type="search"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value)
                      choose('q', e.target.value)
                    }}
                    placeholder="ابحث باسم الحملة أو المكان…"
                    className="h-full w-full min-w-0 rounded-[inherit] bg-transparent pe-4 text-[15px] outline-none placeholder:text-[#98a2b3]"
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:ms-auto">
                  {/* status: a white pill under the chosen one */}
                  <div role="radiogroup" aria-label="حالة الحملة" className="flex rounded-xl bg-line/60 p-1 sm:flex-1 md:flex-none">
                    {STATUSES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={status === s.id}
                        onClick={() => choose('status', s.id, 'all')}
                        className="flex-1 rounded-[9px] px-3.5 py-2 text-sm font-bold whitespace-nowrap text-muted transition-[background-color,color,box-shadow] duration-200 aria-checked:bg-surface aria-checked:text-ink aria-checked:shadow-[0_1px_3px_rgb(33_41_59/0.12)] md:flex-none"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <label className="relative sm:flex-none">
                    <span className="sr-only">ترتيب الحملات</span>
                    <select
                      value={sort}
                      onChange={(e) => choose('sort', e.target.value, 'suggested')}
                      className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-line bg-surface ps-4 pe-10 text-sm font-bold outline-none focus-visible:border-teal"
                    >
                      {SORTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <svg className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-muted" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </label>
                </div>
              </div>

              {/* the sectors, with how many campaigns each has; a row you swipe on phones */}
              <div ref={chips} role="radiogroup" aria-label="القطاع" className="no-scrollbar -mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) md:mx-0 md:flex-wrap md:px-0">
                {[{ name: '', label: 'كل القطاعات', count: campaigns.length }, ...sectors.map((s) => ({ ...s, label: s.name }))].map((s) => {
                  const on = sector === s.name
                  return (
                    <button
                      key={s.label}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => choose('sector', s.name)}
                      className={`${chip} ${on ? 'border-teal-dark bg-teal-dark text-white' : 'border-line bg-surface text-ink hover:border-teal/50 hover:text-teal-dark'}`}
                    >
                      {s.label}
                      <span className={`text-xs tabular-nums ${on ? 'text-white/70' : 'text-muted'}`}>{s.count}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ── how many ── */}
            <div className="mt-7 mb-5 flex items-center justify-between gap-4 text-sm" aria-live="polite">
              <p className="text-muted">
                {list.length ? (
                  <>
                    {howMany(list.length)}
                    {list.length > visible.length && <> · تظهر {visible.length}</>}
                  </>
                ) : (
                  'لا نتائج'
                )}
              </p>
              {filtered && (
                <button type="button" onClick={clear} className="font-bold text-teal-dark hover:underline">
                  مسح الاختيارات
                </button>
              )}
            </div>

            {/* ── the campaigns ── */}
            {list.length ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                {visible.map((c) => (
                  <CampaignCard key={c.id} campaign={c} />
                ))}
              </div>
            ) : (
              <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-surface px-6 py-16 text-center">
                <span className="tatreez mb-5 block h-[21px] w-[84px]" aria-hidden="true" />
                <p className="text-lg font-extrabold">لا توجد حملات تطابق اختيارك</p>
                <p className="mt-1 text-muted">جرّب كلمة أخرى، أو قطاعًا آخر.</p>
                <Button variant="outline" small onClick={clear} className="mt-6">
                  عرض كل الحملات
                </Button>
              </div>
            )}

            {/* ── more ── */}
            {list.length > visible.length ? (
              <div className="mt-10 flex justify-center">
                <Button variant="outline" onClick={more} className="max-sm:w-full">
                  عرض المزيد ({Math.min(PAGE, list.length - visible.length)} من {list.length - visible.length})
                </Button>
              </div>
            ) : (
              list.length > PAGE && <p className="mt-10 text-center text-sm text-muted">هذه كل الحملات · شكرًا لأنك وصلت إلى هنا</p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
