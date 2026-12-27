import { Gift } from '@phosphor-icons/react'
import Checkbox from '@/components/form/Checkbox'
import TextField from '@/components/form/TextField'
import { useLocale } from '@/i18n/locale'
import type { Errors, Form, SetForm } from '@/lib/checkout'

type Props = { form: Form; errors: Errors; set: SetForm }

// Gift in someone's name; they are told by email
export default function GiftFields({ form, errors, set }: Props) {
  const { t } = useLocale()

  return (
    <div className="o-corners-20 bg-ivory p-4 ring-1 ring-line ring-inset">
      <Checkbox checked={form.gift} onChange={(v) => set('gift', v)}>
        <span className="flex items-center gap-2 font-semibold">
          <Gift aria-hidden="true" className="size-5 text-crimson" />
          {t.giftTitle}
        </span>
        <span className="block text-sm/[1.7] text-charcoal">{t.giftHint}</span>
      </Checkbox>

      {form.gift && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <TextField id="giftName" label={t.giftName} value={form.giftName} error={errors.giftName} onChange={(v) => set('giftName', v)} />
          <TextField
            id="giftEmail"
            label={t.giftEmail}
            type="email"
            dir="ltr"
            value={form.giftEmail}
            error={errors.giftEmail}
            onChange={(v) => set('giftEmail', v)}
          />
          <TextField id="giftPhone" label={t.giftPhone} type="tel" dir="ltr" value={form.giftPhone} onChange={(v) => set('giftPhone', v)} />
        </div>
      )}
    </div>
  )
}
