import { useId, useState } from 'react'

const Eye = ({ off }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
    {off && <path d="M4 4l16 16" />}
  </svg>
)

// A labelled input with a hint or error under it.
// Password inputs get a show/hide button.
export default function Field({ label, hint, error, type = 'text', ...input }) {
  const id = useId()
  const [shown, setShown] = useState(false)
  const isPassword = type === 'password'
  const note = error || hint

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>

      {/* a soft ring around the whole box while typing: teal, or red when the field needs fixing */}
      <div
        className={`flex h-[50px] items-center rounded-xl border bg-surface transition-[border-color,box-shadow] duration-150 ${
          error
            ? 'border-error focus-within:shadow-[0_0_0_4px_rgb(180_35_24/0.12)]'
            : 'border-line hover:border-[#cdd2da] focus-within:border-teal focus-within:shadow-[0_0_0_4px_rgb(47_149_151/0.14)]'
        }`}
      >
        <input
          className="h-full min-w-0 flex-1 rounded-[inherit] border-0 bg-transparent px-3.5 text-base text-ink outline-none placeholder:text-[#98a2b3] autofill:shadow-[inset_0_0_0_40px_#fff] autofill:[-webkit-text-fill-color:var(--color-ink)] [&[dir=ltr]]:text-right"
          id={id}
          type={isPassword && shown ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          {...input}
        />
        {isPassword && (
          <button
            type="button"
            className="grid h-full w-[46px] place-items-center border-0 bg-transparent text-muted hover:text-ink"
            onClick={() => setShown(!shown)}
            aria-label={shown ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}>
            <Eye off={shown} />
          </button>
        )}
      </div>

      {note && (
        <p id={`${id}-note`} className={`text-[13px] ${error ? 'text-error' : 'text-muted'}`}>
          {note}
        </p>
      )}
    </div>
  )
}
