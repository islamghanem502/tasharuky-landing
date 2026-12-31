import { useId, useRef, useState, type ReactNode } from 'react'
import Button from '@/components/shared/Button'
import { cn, toDigits } from '@/lib/utils'
import Envelope from '@/pages/home/sections/parts/Envelope'
import type { EidiyaContent } from '@/types/content'

type Props = {
  content: EidiyaContent
  onGive?: (amount: number) => void // payment starts here. TODO: connect
}

// The amount on a card, currency first in both languages
function Money({ currency, className, children }: { currency: string; className?: string; children: ReactNode }) {
  return (
    <span dir="ltr" className={cn('flex items-center text-[clamp(1.875rem,3.4vw,2.875rem)] leading-none font-bold', className)}>
      {currency}
      {children}
    </span>
  )
}

// Choose an envelope: three ready amounts, or write one
export default function Eidiya({ content, onGive }: Props) {
  const { title, text, currency, gifts, custom, cta } = content
  const [choice, setChoice] = useState<number | 'custom'>(1) // index of the envelope
  const [typed, setTyped] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const id = useId()

  const own = choice === 'custom'
  const amount = own ? Number(typed) : gifts[choice].amount
  const label = own ? custom.label : gifts[choice].label

  const give = () => (amount ? onGive?.(amount) : field.current?.focus())

  return (
    <section id="eidiya" aria-labelledby={`${id}-title`} className="bg-night section-y text-white [--focus:var(--color-gold)]">
      <div className="wrap">
        <h2 id={`${id}-title`} className="text-center text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.35] font-bold en:leading-[1.15]">
          {title}
        </h2>
        <p className="mt-1.5 text-center text-base text-balance text-white/85 lg:text-lg">{text}</p>

        <fieldset className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 md:mt-8 md:grid-cols-4 side:grid-cols-4 xl:gap-x-8">
          <legend className="sr-only">{title}</legend>
          {gifts.map((gift, i) => (
            <label key={gift.amount} className="group cursor-pointer">
              <input type="radio" name={id} checked={choice === i} onChange={() => setChoice(i)} className="sr-only" />
              <Envelope selected={choice === i} card={<Money currency={currency}>{gift.amount}</Money>}>
                {gift.label}
              </Envelope>
            </label>
          ))}
          {/* the label belongs to the text field: a tap anywhere on the envelope starts the writing */}
          <label className="group cursor-text">
            <Envelope
              selected={own}
              card={
                <Money currency={currency} className="w-[80%] border-b-2 border-dashed border-ink/40 pb-1 focus-within:border-solid focus-within:border-ink">
                  <input
                    ref={field}
                    value={typed}
                    onChange={(e) => setTyped(toDigits(e.target.value).slice(0, 6))}
                    onFocus={() => setChoice('custom')}
                    onKeyDown={(e) => e.key === 'Enter' && give()}
                    inputMode="numeric"
                    autoComplete="off"
                    aria-label={custom.field}
                    placeholder={custom.placeholder}
                    className="w-full min-w-0 bg-transparent ps-1 outline-none placeholder:text-[13px] placeholder:font-medium placeholder:text-ink/65 lg:placeholder:text-base"
                  />
                </Money>
              }
            >
              {custom.label}
            </Envelope>
          </label>
        </fieldset>

        <div className="mx-auto mt-9 flex w-fit items-center gap-8 rounded-full bg-white p-2 ps-8 shadow-[14px_20px_26px_-6px_rgb(2_10_16/0.6)] max-sm:w-full max-sm:flex-col max-sm:gap-3 max-sm:rounded-3xl max-sm:p-4">
          <p aria-live="polite" className="flex items-center gap-3 font-medium text-ink">
            <strong dir="ltr" className="text-2xl/none font-bold text-night">
              {currency}
              {amount || '—'}
            </strong>
            {label}
          </p>
          <Button onClick={give} className="max-sm:w-full max-sm:justify-between">
            {cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
