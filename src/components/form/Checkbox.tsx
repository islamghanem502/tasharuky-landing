import type { ReactNode } from 'react'

type Props = { id?: string; checked: boolean; onChange: (checked: boolean) => void; error?: string; children: ReactNode }

// Checkbox with a label that may hold more than text
export default function Checkbox({ id, checked, onChange, error, children }: Props) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-[15px]/[1.7] text-ink">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-0.5 size-5 shrink-0 accent-crimson"
      />
      <span>{children}</span>
    </label>
  )
}
