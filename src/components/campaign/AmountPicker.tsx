import type { Ref } from 'react'
import { inputClass } from '@/components/form/TextField'
import { heart } from '@/components/shared/heart'
import { useLocale } from '@/i18n/locale'
import { cn, money } from '@/lib/utils'
import type { Campaign } from '@/types/content'

type Props = {
  gifts: Campaign['gifts']
  currency: string
  chosen: number | null // null: another amount
  other: string
  error?: string
  otherRef: Ref<HTMLInputElement>
  onChoose: (amount: number) => void
  onOther: (value: string) => void
}

// Three ready amounts with what each one brings, and a field for any other
export default function AmountPicker({ gifts, currency, chosen, other, error, otherRef, onChoose, onOther }: Props) {
  const { t } = useLocale()
  const text = gifts.find((g) => g.amount === chosen)?.text ?? t.anyAmount

  return (
    <fieldset>
      <legend className="sr-only">{t.chooseAmount}</legend>
      <div className="grid grid-cols-3 gap-2">
        {gifts.map(({ amount, text }) => (
          <label
            key={amount}
            className="group/amount relative grid h-14 cursor-pointer place-items-center rounded-2xl bg-white text-lg font-bold text-ink ring-1 ring-ink/25 transition-[background-color,color,box-shadow] duration-300 ring-inset hover:ring-2 hover:ring-green has-checked:bg-green has-checked:text-white has-checked:ring-green has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name="amount"
              value={amount}
              checked={chosen === amount}
              onChange={() => onChoose(amount)}
              aria-label={`${money(amount, currency)}: ${text}`}
              className="absolute inset-0 cursor-pointer appearance-none rounded-2xl outline-none"
            />
            <span dir="ltr">{money(amount, currency)}</span>
            {/* a small heart on the chosen one */}
            <svg
              viewBox="-3 -2 38 35"
              aria-hidden="true"
              className="pointer-events-none absolute -end-1.5 -top-2 w-7 scale-0 transition-transform duration-300 ease-soft group-has-checked/amount:scale-100"
            >
              <path d={heart} strokeWidth="6" strokeLinejoin="round" className="fill-white stroke-white" />
              <path d={heart} className="fill-yellow" />
            </svg>
          </label>
        ))}
      </div>

      <div className="relative mt-2">
        <span
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-y-0 start-4 grid place-items-center font-bold', other ? 'text-ink' : 'text-ink/50')}
        >
          {currency}
        </span>
        <input
          ref={otherRef}
          id="other-amount"
          inputMode="decimal"
          autoComplete="off"
          value={other}
          onChange={(e) => onOther(e.target.value)}
          placeholder={t.otherAmount}
          aria-label={t.otherAmount}
          aria-invalid={error ? true : undefined}
          aria-describedby="amount-text"
          className={cn(inputClass, 'ps-9')}
        />
      </div>
      <p id="amount-text" aria-live="polite" className={cn('mt-2 text-[15px]/relaxed font-semibold', error ? 'text-red' : 'text-green')}>
        {error ?? text}
      </p>
    </fieldset>
  )
}
