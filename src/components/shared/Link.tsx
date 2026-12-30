import type { ComponentProps } from 'react'

type Props = ComponentProps<'a'> & { href: string }

// Links to other sites open in a new tab, so the campaign stays open
export default function Link({ href, children, ...props }: Props) {
  const outside = /^https?:/.test(href)
  return (
    <a href={href} {...(outside && { target: '_blank', rel: 'noreferrer' })} {...props}>
      {children}
    </a>
  )
}
