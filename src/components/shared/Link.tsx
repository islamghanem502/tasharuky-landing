import type { KeyboardEvent, ReactNode } from 'react'

type Props = {
  href?: string
  onClick?: () => void
  onMouseEnter?: () => void
  onKeyDown?: (e: KeyboardEvent) => void
  'data-key'?: string
  className?: string
  children: ReactNode
}

// A link, or a plain button while it has no address
export default function Link({ href, children, ...props }: Props) {
  return href ? (
    <a href={href} {...props}>
      {children}
    </a>
  ) : (
    <button type="button" {...props}>
      {children}
    </button>
  )
}
