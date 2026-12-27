import { cn } from '@/lib/utils'

type Props = { id?: string; children: string; className?: string }

// Section title of the inner pages
export default function SubHeading({ id, children, className }: Props) {
  return (
    <h2 id={id} className={cn('text-2xl/[1.4] font-bold text-ink md:text-[28px]/[1.4]', className)}>
      {children}
    </h2>
  )
}
