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
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-smoke p-1">
        {FREQUENCIES.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={value === f}
            onClick={() => onChange(f)}
            className={cn(
              'h-10 rounded-lg text-[14.5px] font-bold transition-colors',
              value === f ? 'bg-white text-ink shadow-soft' : 'text-muted hover:text-ink',
            )}
          >
            {labels[f]}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
