import type { ReactNode } from 'react'

// Shared look of inputs, selects and text areas
export const inputClass =
  'w-full rounded-xl bg-white px-4 text-[15px] text-ink ring-1 ring-forest/15 ring-inset transition-shadow placeholder:text-muted hover:ring-forest/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-700/70'

type Props = { id: string; label: string; error?: string; children: ReactNode }

// Label, control and error message. The control gets id, aria-invalid and aria-describedby={`${id}-error`}.
export default function Field({ id, label, error, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
