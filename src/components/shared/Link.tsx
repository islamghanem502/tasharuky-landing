import type { ComponentProps } from 'react'
import { Link as RouterLink } from 'react-router'
import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'

type Props = Omit<ComponentProps<'a'>, 'href'> & { href: string }

// Internal links go through the router; the rest (other sites, mailto:, tel:, #section, new tab) are plain links.
// `href` includes the language base ('/en/sectors'), as in usePaths.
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
  // the router adds the language base itself
  const to = base !== '/' && href.startsWith(base) ? `/${href.slice(base.length)}` : href
  return (
    <RouterLink to={to} {...props}>
      {children}
    </RouterLink>
  )
}
