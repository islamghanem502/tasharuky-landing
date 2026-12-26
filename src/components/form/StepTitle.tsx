// Numbered heading of a form step
export default function StepTitle({ id, n, children }: { id: string; n: number; children: string }) {
  return (
    <h2 id={id} className="flex items-center gap-3 text-lg font-bold text-ink">
      <span aria-hidden="true" className="grid size-8 place-items-center o-corners-full bg-crimson text-[15px] leading-none text-ivory tabular-nums">
        {n}
      </span>
      {children}
    </h2>
  )
}
