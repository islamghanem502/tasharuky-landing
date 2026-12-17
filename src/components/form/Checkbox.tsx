import type { ReactNode } from 'react'

type Props = { checked: boolean; onChange: (checked: boolean) => void; children: ReactNode }

// Checkbox with a label that may hold more than text
export default function Checkbox({ checked, onChange, children }: Props) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-[14.5px] text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-green-ink" />
      <span>{children}</span>
    </label>
  )
}
