import type { DonationFrequency } from '@/types/api'
import { useLocale } from '@/i18n/locale'
import { FREQUENCIES } from '@/lib/donation'
import { cn } from '@/lib/utils'

type Props = { value: DonationFrequency; onChange: (value: DonationFrequency) => void }

// One time, weekly or monthly
export default function FrequencyToggle({ value, onChange }: Props) {
  const { t } = useLocale()
  const labels: Record<DonationFrequency, string> = { one_time: t.oneTime, weekly: t.weekly, monthly: t.monthly }

  return (
    <fieldset>
      <legend className="sr-only">{t.frequency}</legend>
      <div className="grid grid-cols-3 gap-1 rounded-full bg-ivory p-1 ring-1 ring-line ring-inset">
        {FREQUENCIES.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={value === f}
            onClick={() => onChange(f)}
            className={cn(
              'h-10 cursor-pointer rounded-full text-[15px] font-semibold transition-colors duration-300',
              value === f ? 'bg-crimson text-ivory' : 'hover:text-ink',
            )}
          >
            {labels[f]}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
