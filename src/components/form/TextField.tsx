import type { ComponentProps } from 'react'
import Field, { fieldProps, inputClass } from '@/components/form/Field'
import { cn } from '@/lib/utils'

type Props = Omit<ComponentProps<'input'>, 'onChange'> & {
  id: string
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
}

// One-line text field with its label and error
export default function TextField({ id, label, error, onChange, ...props }: Props) {
  return (
    <Field id={id} label={label} error={error}>
      <input {...fieldProps(id, error)} {...props} onChange={(e) => onChange(e.target.value)} className={cn(inputClass, 'h-12')} />
    </Field>
  )
}
