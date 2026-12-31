import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { ShieldCheck } from '@phosphor-icons/react'
import AmountPicker from '@/components/campaign/AmountPicker'
import HeartProgress from '@/components/campaign/HeartProgress'
import TextField from '@/components/form/TextField'
import Button from '@/components/shared/Button'
import Link from '@/components/shared/Link'
import { useDaysUntil } from '@/hooks/useDaysUntil'
import { useInView } from '@/hooks/useInView'
import { useLocale } from '@/i18n/locale'
import { isEmail, parseAmount } from '@/lib/giving'
import { money, percentOf } from '@/lib/utils'
import { isTest, type SendGift } from '@/services/gifts'
import type { Campaign } from '@/types/content'

type Props = {
  campaign: Campaign
  currency: string
  eid: string // first day of Eid, YYYY-MM-DD
  onGive: SendGift
}

// Giving in one step: progress, amount, email and the button. `onGive` starts the payment.
export default function GivingBox({ campaign, currency, eid, onGive }: Props) {
  const { id, raised, target, gifts } = campaign
  const { t, locale } = useLocale()
  const { ref, seen } = useInView<HTMLElement>(0.1)
  const days = useDaysUntil(eid)
  const navigate = useNavigate()

  const [chosen, setChosen] = useState<number | null>(gifts[1]?.amount ?? null)
  const [other, setOther] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [wrong, setWrong] = useState({ amount: false, email: false })
  const [state, setState] = useState<'idle' | 'sending' | 'failed'>('idle')
  const otherRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const amount = chosen ?? parseAmount(other)
  const left = target - raised

  const choose = (value: number) => {
    setChosen(value)
    setOther('')
    setWrong((w) => ({ ...w, amount: false }))
  }
  const write = (value: string) => {
    setChosen(null)
    setOther(value)
    setWrong((w) => ({ ...w, amount: false }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = { amount: amount === null, email: !isEmail(email.trim()) }
    setWrong(found)
    if (amount === null) return otherRef.current?.focus()
    if (found.email) return emailRef.current?.focus()

    setState('sending')
    try {
      const result = await onGive({ campaignId: id, amount, currency: 'USD', name: name.trim() || undefined, email: email.trim(), locale })
      if (result.status === 'redirect') return location.assign(result.url)
      if (result.status === 'paid') return await navigate(`/thanks?campaign=${id}&amount=${amount}`)
      setState('failed')
    } catch {
      setState('failed')
    }
  }

  return (
    <section ref={ref} id="support" aria-labelledby="support-title" className="scroll-mt-12 rounded-[30px] bg-white p-5 shadow-cast sm:p-6">
      <div className="flex items-center gap-4">
        <HeartProgress percent={percentOf(raised, target)} on={seen} className="w-19 shrink-0 overflow-visible" />
        <div>
          <h2 id="support-title" className="sr-only">
            {t.yourGift}
          </h2>
          <p className="text-[15px]/snug text-ink/80">
            <b dir="ltr" className="text-2xl/snug font-bold text-ink">
              {money(raised, currency)}
            </b>{' '}
            {t.of}{' '}
            <span dir="ltr" className="inline-block">
              {money(target, currency)}
            </span>
          </p>
          <p className="text-[15px]/relaxed font-semibold text-green">{left > 0 ? t.remaining(money(left, currency)) : t.completed}</p>
          <p className="min-h-[1.6em] text-sm/relaxed text-ink/80">{days && t.daysToEid(days)}</p>
        </div>
      </div>

      <form onSubmit={submit} noValidate className="mt-5 grid gap-4 border-t border-line pt-5">
        <AmountPicker
          gifts={gifts}
          currency={currency}
          chosen={chosen}
          other={other}
          error={wrong.amount ? t.wrongAmount : undefined}
          otherRef={otherRef}
          onChoose={choose}
          onOther={write}
        />
        <div className="grid gap-3 sm:max-lg:grid-cols-2">
          <TextField id="name" label={t.name} autoComplete="name" value={name} onChange={setName} />
          <TextField
            ref={emailRef}
            id="email"
            label={t.email}
            type="email"
            dir="ltr"
            autoComplete="email"
            value={email}
            error={wrong.email ? t.wrongEmail : undefined}
            onChange={(value) => {
              setEmail(value)
              setWrong((w) => ({ ...w, email: false }))
            }}
            className="rtl:text-right"
          />
        </div>

        <div>
          {state === 'failed' && (
            <p role="alert" className="mb-3 text-[15px]/relaxed font-semibold text-red">
              {t.failed}
            </p>
          )}
          <Button type="submit" disabled={state === 'sending'} className="w-full justify-between text-lg">
            {state === 'sending' ? t.sending : amount === null ? campaign.give : t.giveSum(money(amount, currency))}
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[15px]/relaxed font-semibold text-ink">
            <ShieldCheck aria-hidden="true" weight="fill" className="size-[18px] shrink-0 text-green" />
            {isTest ? t.test : t.safe}
          </p>
          <p className="mt-0.5 text-center text-sm/relaxed text-balance text-ink/75">
            {t.agree}{' '}
            <Link href="/terms" className="underline underline-offset-4 hover:text-green">
              {t.terms}
            </Link>{' '}
            {t.and}
            <Link href="/refund-policy" className="underline underline-offset-4 hover:text-green">
              {t.refund}
            </Link>
          </p>
        </div>
      </form>
    </section>
  )
}
