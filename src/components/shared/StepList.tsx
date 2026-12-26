import type { Step } from '@/types/content'
import { cn } from '@/lib/utils'

// Numbered steps in order. Columns come from `className`.
export default function StepList({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol className={cn('grid gap-x-8 gap-y-5', className)}>
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-3.5">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center o-corners-full bg-crimson/[.07] text-lg leading-none font-bold text-crimson tabular-nums"
          >
            {i + 1}
          </span>
          <div>
            <h3 className="text-[17px]/[1.6] font-bold text-ink">{s.title}</h3>
            <p className="mt-0.5 text-[15px]/[1.8] text-pretty">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
