import type { ComponentProps } from 'react'
import { Link as RouterLink } from 'react-router'
import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string }

// A link to one of our own pages moves there without reloading the site; anything else
// (another site, mailto:, tel:, a #section of this page, a new tab) is a plain link.
// `href` carries the language base ('/en/sectors'), as usePaths builds it.
export default function Link({ href, children, ...props }: Props) {
  const { locale } = useLocale()
  const base = locales[locale].base
  const own = href.startsWith('/') && !href.startsWith('//') && props.target !== '_blank'
  if (!own)
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  // the router works relative to the language base
  const to = base !== '/' && href.startsWith(base) ? `/${href.slice(base.length)}` : href
  return (
    <RouterLink to={to} {...props}>
      {children}
    </RouterLink>
  )
}
