import type { KeyboardEvent, ReactNode } from 'react'
import { Link as RouterLink } from 'react-router'

type Props = {
  href?: string // a page ('/about'), a section ('/#about', '#support') or another address. Without it, renders a button.
  type?: 'button' | 'submit'
  disabled?: boolean
  target?: '_blank' // a new tab
  onClick?: () => void
  onMouseEnter?: () => void
  onKeyDown?: (e: KeyboardEvent) => void
  'aria-current'?: 'page'
  'aria-label'?: string
  'data-key'?: string
  className?: string
  children: ReactNode
}

// A link of the site, a plain link or a button. The router adds the language to the pages of the site.
export default function Link({ href, type = 'button', disabled, target, children, ...props }: Props) {
  if (!href)
    return (
      <button type={type} disabled={disabled} {...props}>
        {children}
      </button>
    )
  if (/^[/#]/.test(href))
    return (
      <RouterLink to={href} target={target} {...props}>
        {children}
      </RouterLink>
    )
  return (
    <a href={href} target={target} {...props}>
      {children}
    </a>
  )
}
