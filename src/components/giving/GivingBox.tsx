import { LockSimple, X } from '@phosphor-icons/react'
import TextField from '@/components/form/TextField'
import GiftDrawing from '@/components/giving/GiftDrawing'
import Button from '@/components/shared/Button'
import { heart } from '@/components/shared/heart'
import Link from '@/components/shared/Link'
import { useDaysUntil } from '@/hooks/useDaysUntil'
import { useOwnHeight } from '@/hooks/useOwnHeight'
import type { Giving } from '@/hooks/useGiving'
import { useLocale } from '@/i18n/locale'
import { cn, money } from '@/lib/utils'

type Props = {
  id: string
  giving: Giving
  currency: string
  other: string // name of the typed amount
  eid: string // first day of Eid, YYYY-MM-DD
  className?: string
}

const legal = 'underline underline-offset-4 hover:text-green'

// The envelope of the giver: what is in it, the total, the email and the button. It sits inside the form of Gifts.tsx.
export default function GivingBox({ id, giving, currency, other, eid, className }: Props) {
  const { lines, otherAmount, total, email, wrong, state, emailRef, setCount, setOther, setEmail } = giving
  const { t } = useLocale()
  const days = useDaysUntil(eid)
  const ref = useOwnHeight<HTMLElement>() // a box taller than the screen stays with its button in view

  const rows = lines.map(({ id, title, icon, price, count }) => ({
    id,
    title,
    sum: price * count,
    count,
    drawing: <GiftDrawing icon={icon} className="size-9.5 shrink-0 overflow-visible" />,
    remove: () => setCount(id, 0),
  }))
  if (otherAmount)
    rows.push({
      id: 'other',
      title: other,
      sum: otherAmount,
      count: 1,
      drawing: (
        <svg viewBox="-4 -3 40 37" aria-hidden="true" className="w-9.5 shrink-0 p-0.5">
          <path d={heart} className="fill-yellow" />
        </svg>
      ),
      remove: () => setOther(''),
    })

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('scroll-mt-[calc(var(--section-y)*0.5+1rem)] overflow-clip rounded-[30px] bg-white shadow-cast', className)}
    >
      {/* the envelope, with the heart as its seal */}
      <div className="relative h-22 bg-red text-center">
        <svg viewBox="0 0 344 104" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
          <path d="M0 0L160 92Q172 99 184 92L344 0V104H0Z" className="fill-ink" opacity="0.16" />
        </svg>
        <h3 id={`${id}-title`} className="relative pt-2.5 text-[21px]/snug font-bold text-white">
          {t.yourGift}
        </h3>
        <svg
          viewBox="-4 -3 40 37"
          aria-hidden="true"
          className="absolute -bottom-6 left-1/2 w-15 -translate-x-1/2 drop-shadow-[2px_4px_3px_rgb(16_35_29/0.28)]"
        >
          <path d={heart} strokeWidth="5" strokeLinejoin="round" className="fill-white stroke-white" />
          <path d={heart} className="fill-yellow" />
        </svg>
      </div>

      <div className="px-5 pt-6 pb-4 sm:max-lg:px-8">
        <p className="min-h-[1.7em] text-center text-sm/relaxed text-ink/80">{days && t.daysToEid(days)}</p>

        {rows.length > 0 ? (
          <ul aria-label={t.yourGift} className="mt-1 divide-y divide-line">
            {rows.map(({ id, title, sum, count, drawing, remove }) => (
              <li key={id} className="flex items-center gap-2.5 py-1 motion-safe:animate-fade">
                {drawing}
                <p className="min-w-0 flex-1 text-base/snug font-semibold text-ink">
                  {title}
                  {count > 1 && <span className="ms-1.5 inline-block text-[15px] font-bold text-green">×{count}</span>}
                </p>
                <b dir="ltr" className="text-base font-bold text-ink tabular-nums">
                  {money(sum, currency)}
                </b>
                <button
                  type="button"
                  aria-label={t.remove(title)}
                  onClick={remove}
                  className="-me-2 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-ink/60 transition-colors hover:bg-ink/8 hover:text-ink"
                >
                  <X weight="bold" className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p
            role={wrong === 'empty' ? 'alert' : undefined}
            className={cn('py-5 text-center text-base/relaxed text-balance', wrong === 'empty' ? 'font-semibold text-red' : 'text-ink/80')}
          >
            {wrong === 'empty' ? t.chooseFirst : t.empty}
          </p>
        )}

        <p className="mt-1 flex items-baseline justify-between border-t border-line pt-3 pb-3 font-bold text-ink">
          {t.total}
          <output dir="ltr" className="text-[28px]/none font-bold text-green tabular-nums">
            {money(total, currency)}
          </output>
        </p>

        <TextField
          ref={emailRef}
          id="email"
          label={t.email}
          type="email"
          dir="ltr"
          autoComplete="email"
          value={email}
          error={wrong === 'email' ? t.wrongEmail : undefined}
          onChange={setEmail}
          className="rtl:text-right"
        />
        {state === 'failed' && (
          <p role="alert" className="mt-3 text-[15px]/relaxed font-semibold text-red">
            {t.failed}
          </p>
        )}
        <Button type="submit" disabled={state === 'sending'} className="mt-3.5 w-full justify-between text-lg">
          {state === 'sending' ? t.sending : total ? t.giveSum(money(total, currency)) : t.give}
        </Button>
        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-sm/relaxed font-semibold text-ink">
          <LockSimple aria-hidden="true" weight="fill" className="size-4 shrink-0 text-green" />
          {t.safe}
        </p>
        <p className="mt-0.5 text-center text-sm/relaxed text-balance text-ink/75">
          {t.agree}{' '}
          <Link href="/terms" target="_blank" className={legal}>
            {t.terms}
          </Link>{' '}
          {t.and}
          <Link href="/refund-policy" target="_blank" className={legal}>
            {t.refund}
          </Link>
        </p>
      </div>
    </section>
  )
}
