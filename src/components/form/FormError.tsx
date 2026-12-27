// Message when a form could not be sent
export default function FormError({ children }: { children: string }) {
  return (
    <p role="alert" className="rounded-2xl bg-crimson/[.07] px-4 py-3 text-[15px] font-semibold text-crimson">
      {children}
    </p>
  )
}
