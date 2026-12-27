import { CaretDown } from '@phosphor-icons/react'
import Checkbox from '@/components/form/Checkbox'
import Field, { inputClass } from '@/components/form/Field'
import TextField from '@/components/form/TextField'
import { useLocale } from '@/i18n/locale'
import type { Errors, Form, SetForm } from '@/lib/checkout'
import type { DialCode } from '@/lib/countries'
import { cn } from '@/lib/utils'

type Props = { form: Form; errors: Errors; codes: DialCode[]; set: SetForm }

// Supporter's details: name, email, phone and a note
export default function DonorFields({ form, errors, codes, set }: Props) {
  const { t } = useLocale()

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField id="name" label={t.fullName} autoComplete="name" value={form.name} error={errors.name} onChange={(v) => set('name', v)} />
        <TextField
          id="email"
          label={t.email}
          type="email"
          dir="ltr"
          autoComplete="email"
          value={form.email}
          error={errors.email}
          onChange={(v) => set('email', v)}
        />
      </div>

      <Checkbox checked={form.anonymous} onChange={(v) => set('anonymous', v)}>
        {t.anonymous}
      </Checkbox>

      <Field id="phone" label={t.phone}>
        <div dir="ltr" className="flex gap-2">
          <div className="relative w-36 shrink-0">
            <select
              aria-label={t.dialCode}
              value={form.country}
              onChange={(e) => set('country', e.target.value)}
              className={cn(inputClass, 'h-12 cursor-pointer appearance-none ps-3 pe-9')}
            >
              {codes.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.flag} {o.dial} {o.code}
                </option>
              ))}
            </select>
            <CaretDown aria-hidden="true" weight="bold" className="pointer-events-none absolute end-3.5 top-1/2 size-3.5 -translate-y-1/2 text-ink" />
          </div>
          <input
            id="phone"
            type="tel"
            autoComplete="tel-national"
            value={form.phone}
            onChange={(e) => set('phone', e.target.value)}
            className={cn(inputClass, 'h-12 min-w-0 flex-1')}
          />
        </div>
      </Field>

      <Field id="note" label={t.note}>
        <textarea
          id="note"
          rows={2}
          maxLength={300}
          value={form.note}
          onChange={(e) => set('note', e.target.value)}
          placeholder={t.notePlaceholder}
          className={cn(inputClass, 'py-3')}
        />
      </Field>
    </>
  )
}
