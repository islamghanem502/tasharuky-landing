import type { ReactNode } from 'react'
import FieldError from '@/components/form/FieldError'

// Shared look of inputs, selects and text areas
export const inputClass =
  'w-full rounded-2xl bg-white px-4 text-base text-ink ring-1 ring-ink/20 ring-inset transition-shadow placeholder:text-charcoal/75 hover:ring-ink/40 focus-edge aria-[invalid=true]:[--focus:var(--color-crimson)] aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-crimson'

// What ties a control to its Field
export const fieldProps = (id: string, error?: string) => ({ id, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-error` : undefined })

type Props = { id: string; label: string; error?: string; children: ReactNode }

// Label, control and error message
export default function Field({ id, label, error, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[15px]/[1.6] font-semibold text-ink">
        {label}
      </label>
      {children}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  )
}
