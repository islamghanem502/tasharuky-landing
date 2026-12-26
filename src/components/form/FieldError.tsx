import { WarningCircle } from '@phosphor-icons/react'

// What is wrong with a field, read out when it shows
export default function FieldError({ id, children }: { id?: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm/[1.6] font-semibold text-crimson">
      <WarningCircle aria-hidden="true" weight="fill" className="mt-0.5 size-[18px] shrink-0" />
      {children}
    </p>
  )
}
