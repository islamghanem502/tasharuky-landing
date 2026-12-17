import { useLocale } from '@/i18n/locale'
import { usd } from '@/lib/campaign'
import { MIN_DONATION, PRESET_AMOUNTS, parseAmount } from '@/lib/donation'
import { cn } from '@/lib/utils'
import { inputClass } from '@/components/form/Field'

type Props = { value: string; onChange: (value: string) => void }

// Suggested amounts as chips, and a box for any other. `value` is what the box holds, in dollars.
export default function AmountPicker({ value, onChange }: Props) {
  const { t } = useLocale()
  const invalid = value !== '' && parseAmount(value) === null

  return (
    <fieldset>
      <legend className="sr-only">{t.amountOf}</legend>
      <div className="grid grid-cols-4 gap-2">
        {PRESET_AMOUNTS.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={Number(value) === a}
            onClick={() => onChange(String(a))}
            className={cn(
              'h-12 min-w-0 rounded-xl text-[15px] font-bold tabular-nums transition-colors',
              Number(value) === a
                ? 'bg-forest text-white'
                : 'bg-white text-ink ring-1 ring-forest/15 ring-inset hover:bg-green-ink hover:text-white hover:ring-green-ink',
            )}
          >
            {usd(a)}
          </button>
        ))}
        <input
          type="number"
          inputMode="decimal"
          dir="ltr"
          min={MIN_DONATION}
          step="any"
          value={PRESET_AMOUNTS.includes(Number(value)) ? '' : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.otherAmount}
          aria-label={t.otherAmount}
          aria-invalid={invalid}
          aria-describedby="amount-hint"
          className={cn(inputClass, 'h-12 min-w-0 px-2 text-center font-bold tabular-nums')}
        />
      </div>
      <p id="amount-hint" aria-live="polite" className={cn('mt-2 text-[13px]', invalid ? 'font-semibold text-red-700' : 'text-muted')}>
        {t.minAmount(usd(MIN_DONATION))}
      </p>
    </fieldset>
  )
}
