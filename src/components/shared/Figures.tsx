import { cn } from '@/lib/utils'

export type Figure = { value: string; label: string }

// Three figures in a row between thin lines
export default function Figures({ list, className }: { list: Figure[]; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-3 text-center', className)}>
      {list.map((f, i) => (
        <div key={f.label} className={cn('flex flex-col-reverse px-1 sm:px-3', i > 0 && 'border-s border-line')}>
          <dt className="mt-0.5 text-sm/[1.5]">{f.label}</dt>
          <dd className="text-lg/[1.4] tight:text-base/[1.5] font-bold text-ink tabular-nums">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}
