// Title + short text at the top of a section.
// eyebrowBelow: show the small label under the title instead of above it.
// dark: for the teal and ink sections (gold label, light text).
export default function SectionHeader({ eyebrow, eyebrowBelow, title, text, center, dark, children }) {
  const label = `text-[15px] font-bold ${dark ? 'text-mark' : 'text-teal'}`
  return (
    <header className={`mb-7 flex flex-wrap items-end gap-x-10 gap-y-4 md:mb-10 ${center ? 'justify-center text-center' : 'justify-between'}`}>
      <div>
        {eyebrow && !eyebrowBelow && <p className={`mb-2 ${label}`}>{eyebrow}</p>}
        <h2 className="text-[28px] leading-[1.35] font-extrabold text-balance md:text-[40px]">{title}</h2>
        {eyebrow && eyebrowBelow && <p className={`mt-2.5 ${label}`}>{eyebrow}</p>}
        {text && (
          <p className={`mt-2.5 max-w-[36em] text-base text-pretty md:text-[17px] ${center ? 'mx-auto' : ''} ${dark ? 'text-white/78' : 'text-muted'}`}>{text}</p>
        )}
      </div>
      {children}
    </header>
  )
}
