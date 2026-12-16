import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { children: ReactNode; dark?: boolean; as?: 'p' | 'h2'; id?: string; className?: string }

// Small line above a section title: a short green rule, then the words
export default function Eyebrow({ children, dark, as: Tag = 'p', id, className }: Props) {
  return (
    <Tag id={id} className={cn('flex items-center gap-2.5 text-[13px] font-bold sm:text-sm', dark ? 'text-green-light' : 'text-green-ink', className)}>
      <span aria-hidden="true" className={cn('h-0.5 w-6 shrink-0 rounded-full', dark ? 'bg-green-light' : 'bg-green')} />
      {children}
    </Tag>
  )
}
