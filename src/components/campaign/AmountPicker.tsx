import { inputClass } from '@/components/form/Field'
import { useLocale } from '@/i18n/locale'
import { MIN_DONATION, PRESET_AMOUNTS, parseAmount } from '@/lib/donation'
import { money } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { value: string; onChange: (value: string) => void }

// Suggested amounts, and a box for any other. `value` is what the box holds, in dollars.
export default function AmountPicker({ value, onChange }: Props) {
  const { t } = useLocale()
  const invalid = value !== '' && parseAmount(value) === null

  return (
    <fieldset className="@container">
      <legend className="sr-only">{t.amountOf}</legend>
      <div className="grid grid-cols-3 gap-2 @md:grid-cols-5">
        {PRESET_AMOUNTS.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={Number(value) === a}
            onClick={() => onChange(String(a))}
            className={cn(
              'h-12 min-w-0 cursor-pointer rounded-2xl text-lg font-bold tabular-nums transition-colors duration-300',
              Number(value) === a ? 'bg-crimson text-ivory' : 'bg-white text-ink ring-1 ring-ink/20 ring-inset hover:ring-2 hover:ring-crimson',
            )}
          >
            {money(a)}
          </button>
        ))}
        <input
          id="amount"
          inputMode="decimal"
          dir="ltr"
          autoComplete="off"
          value={PRESET_AMOUNTS.includes(Number(value)) ? '' : value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.otherAmount}
          aria-label={t.otherAmount}
          aria-invalid={invalid}
          aria-describedby="amount-hint"
          className={cn(inputClass, 'col-span-3 h-12 min-w-0 px-3 text-center font-semibold tabular-nums @md:col-span-2')}
        />
      </div>
      <p id="amount-hint" aria-live="polite" className={cn('mt-2 text-sm', invalid && 'font-semibold text-crimson')}>
        {t.minAmount(money(MIN_DONATION))}
      </p>
    </fieldset>
  )
}
