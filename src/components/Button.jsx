import { Link } from 'react-router'

// Forward arrow (up-left in RTL). On hover it flies out and a copy slides in.
const arrowPath = 'M17 17 7 7M7 16V7h9'
const Arrow = () => (
  <span className="grid size-[18px] overflow-hidden">
    {['transition-transform duration-500 ease-swing group-hover:-translate-x-[160%] group-hover:-translate-y-[160%]', 'translate-x-[160%] translate-y-[160%] transition-transform duration-500 ease-swing group-hover:translate-0'].map((motion) => (
      <svg key={motion} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`[grid-area:1/1] size-full motion-reduce:transition-none ${motion}`}>
        <path d={arrowPath} />
      </svg>
    ))}
  </span>
)

// Colours per variant; --sweep is the hover fill.
const variants = {
  primary: 'border-transparent bg-brick text-white [--sweep:var(--color-brick-dark)] shadow-[0_10px_24px_-14px_rgb(131_46_36/0.45)] hover:shadow-[0_16px_30px_-14px_rgb(131_46_36/0.5)]',
  teal: 'border-transparent bg-teal text-white [--sweep:var(--color-teal-dark)] shadow-[0_10px_24px_-14px_rgb(12_119_118/0.45)] hover:shadow-[0_16px_30px_-14px_rgb(12_119_118/0.5)]',
  light: 'border-transparent bg-white text-ink [--sweep:var(--color-teal-soft)] shadow-[0_10px_24px_-14px_rgb(0_0_0/0.25)]',
  outline: 'border-line bg-surface text-ink [--sweep:var(--color-teal-soft)] shadow-soft hover:border-teal/40 hover:text-teal-dark',
}
const boxes = {
  primary: 'bg-white text-brick',
  teal: 'bg-white text-teal-dark',
  light: 'bg-teal-dark text-white',
  outline: 'bg-teal-soft text-teal-dark group-hover:bg-teal-dark group-hover:text-white',
}

// Link (`to`), anchor (`href`) or button.
// variant: primary | teal | light | outline. Hover: a darker fill sweeps in from the right.
export default function Button({ to, href, variant = 'primary', small, full, arrow = !small, className = '', children, ...rest }) {
  const classes = [
    'group relative isolate inline-flex items-center justify-center gap-3.5 overflow-hidden border-[1.5px] font-bold leading-none whitespace-nowrap',
    'rounded-xl transition-[border-color,box-shadow,color,scale] duration-300 active:scale-[0.98]',
    // hover sweep layer
    'before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:bg-(--sweep) before:transition-transform before:duration-500 before:ease-swing hover:before:scale-x-100 motion-reduce:before:transition-none',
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
      <span className="leading-[1.6]">{children}</span>
      {arrow && (
        <span className={`grid place-items-center transition-colors duration-300 ${small ? 'size-[34px] rounded-lg' : 'size-10 rounded-[9px]'} ${boxes[variant]}`} aria-hidden="true">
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
