import type { Ref } from 'react'
import { inputClass } from '@/components/form/TextField'
import { cn } from '@/lib/utils'

type Props = {
  title: string
  text: string
  currency: string
  value: string
  error?: string
  onChange: (value: string) => void
  ref?: Ref<HTMLInputElement>
}

// Any amount, alone or with the gifts
export default function OtherAmount({ title, text, currency, value, error, onChange, ref }: Props) {
  return (
    <div className="flex flex-col justify-between gap-x-6 gap-y-3 rounded-[22px] bg-white px-5 py-4.5 shadow-cast sm:flex-row sm:items-center sm:rounded-[30px] sm:px-6 sm:py-5">
      <div>
        <label htmlFor="other-amount" className="text-xl/snug font-bold text-green">
          {title}
        </label>
        <p id="other-text" aria-live="polite" className={cn('mt-0.5 text-[15px]/relaxed', error ? 'font-semibold text-red' : 'text-ink/80')}>
          {error ?? text}
        </p>
      </div>
      <div className="relative sm:w-46 sm:shrink-0" dir="ltr">
        <span
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-y-0 left-5 grid place-items-center text-xl font-bold', value ? 'text-ink' : 'text-ink/50')}
        >
          {currency}
        </span>
        <input
          ref={ref}
          id="other-amount"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby="other-text"
          className={cn(inputClass, 'h-13 rounded-full pl-10 text-xl font-bold')}
        />
      </div>
    </div>
  )
}
