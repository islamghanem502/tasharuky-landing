import type { ComponentProps, Ref } from 'react'
import { cn } from '@/lib/utils'

export const inputClass =
  'h-12 w-full rounded-2xl bg-white px-4 text-base text-ink ring-1 ring-ink/25 ring-inset transition-shadow placeholder:text-ink/60 hover:ring-ink/45 focus:ring-2 focus:ring-green focus:outline-none aria-invalid:ring-2 aria-invalid:ring-red'

type Props = Omit<ComponentProps<'input'>, 'onChange'> & {
  id: string
  label: string
  error?: string
  onChange: (value: string) => void
  ref?: Ref<HTMLInputElement>
}

// One-line field with its label and error
export default function TextField({ id, label, error, onChange, className, ...props }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm/relaxed font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={cn(inputClass, className)}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm/relaxed font-semibold text-red">
          {error}
        </p>
      )}
    </div>
  )
}
