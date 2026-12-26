import { Gift } from '@phosphor-icons/react'
import Checkbox from '@/components/form/Checkbox'
import Field, { fieldProps, inputClass } from '@/components/form/Field'
import { useLocale } from '@/i18n/locale'
import type { Errors, Form, SetForm } from '@/lib/checkout'
import { cn } from '@/lib/utils'

type Props = { form: Form; errors: Errors; set: SetForm }

// Given in someone's name: the recipient is told by email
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
          <Field id="giftName" label={t.giftName} error={errors.giftName}>
            <input
              {...fieldProps('giftName', errors.giftName)}
              value={form.giftName}
              onChange={(e) => set('giftName', e.target.value)}
              className={cn(inputClass, 'h-12')}
            />
          </Field>
          <Field id="giftEmail" label={t.giftEmail} error={errors.giftEmail}>
            <input
              {...fieldProps('giftEmail', errors.giftEmail)}
              type="email"
              dir="ltr"
              value={form.giftEmail}
              onChange={(e) => set('giftEmail', e.target.value)}
              className={cn(inputClass, 'h-12')}
            />
          </Field>
          <Field id="giftPhone" label={t.giftPhone}>
            <input
              id="giftPhone"
              type="tel"
              dir="ltr"
              value={form.giftPhone}
              onChange={(e) => set('giftPhone', e.target.value)}
              className={cn(inputClass, 'h-12')}
            />
          </Field>
        </div>
      )}
    </div>
  )
}
