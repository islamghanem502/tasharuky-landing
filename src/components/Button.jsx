import { Link } from 'react-router'

// Points forward in Arabic (up and to the left); on hover it turns to point straight ahead
const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-[18px] transition-transform duration-500 ease-swing group-hover:-rotate-45"
  >
    <path d="M17 17 7 7M7 16V7h9" />
  </svg>
)

// Each variant sets the button's colours, its arrow box, and the glow under it
const variants = {
  primary: 'border-transparent bg-brick text-white hover:bg-brick-dark shadow-[0_10px_24px_-14px_rgb(131_46_36/0.45)] hover:shadow-[0_16px_30px_-14px_rgb(131_46_36/0.45)]',
  teal: 'border-transparent bg-teal text-white hover:bg-teal-dark shadow-[0_10px_24px_-14px_rgb(12_119_118/0.45)] hover:shadow-[0_16px_30px_-14px_rgb(12_119_118/0.45)]',
  light: 'border-transparent bg-white text-ink hover:bg-teal-soft shadow-[0_10px_24px_-14px_rgb(0_0_0/0.25)]',
  outline: 'border-line bg-surface text-ink shadow-soft hover:border-teal/50 hover:text-teal-dark',
}
const boxes = {
  primary: 'bg-white text-brick',
  teal: 'bg-white text-teal-dark',
  light: 'bg-teal-dark text-white',
  outline: 'bg-teal-soft text-teal-dark',
}

// A page link with `to`, a normal link with `href`, otherwise a button.
// variant: 'primary' (brick) | 'teal' | 'light' (for dark backgrounds) | 'outline'
// arrow: the white arrow box at the end (on by default, off for small buttons)
export default function Button({ to, href, variant = 'primary', small, full, arrow = !small, className = '', children, ...rest }) {
  const classes = [
    'group inline-flex items-center justify-center gap-3.5 border-[1.5px] font-bold leading-none whitespace-nowrap',
    'rounded-xl transition-[background-color,border-color,box-shadow,transform] duration-250 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',
    small ? 'h-11 text-[15px]' : 'h-[52px] text-base',
    arrow ? (small ? 'ps-[18px] pe-[5px]' : 'ps-[22px] pe-1.5') : small ? 'px-5' : 'px-[26px]',
    variants[variant],
    full && 'w-full',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {/* the text twice: on hover the first rolls up and out, the second rolls in from below */}
      <span className="grid overflow-hidden leading-[1.6]">
        <span className="[grid-area:1/1] transition-transform duration-500 ease-swing group-hover:-translate-y-full">{children}</span>
        <span className="[grid-area:1/1] translate-y-full transition-transform duration-500 ease-swing group-hover:translate-y-0" aria-hidden="true">
          {children}
        </span>
      </span>
      {arrow && (
        <span className={`grid place-items-center ${small ? 'size-[34px] rounded-lg' : 'size-10 rounded-[9px]'} ${boxes[variant]}`} aria-hidden="true">
          <Arrow />
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
