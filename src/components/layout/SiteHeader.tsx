import Logo from '@/components/brand/Logo'
import LanguageLink from '@/components/layout/LanguageLink'
import { useLocale } from '@/i18n/locale'
import { locales } from '@/i18n/strings'
import type { SiteContent } from '@/types/content'

type Props = { site: SiteContent }

// Lies over the top of the hero
export default function SiteHeader({ site }: Props) {
  const { locale } = useLocale()

  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 wide:px-[4vw] wide:py-[clamp(0.6rem,3svh,1.75rem)]">
      <a href={locales[locale].base} className="rounded-lg">
        <Logo title={site.name} className="wide:h-[clamp(1.9rem,6.3svh,3.5rem)]" />
      </a>
      <LanguageLink className="-mx-3 grid h-11 place-items-center rounded-full px-3 pt-0.5 font-bold transition-colors duration-300 hover:text-red" />
    </header>
  )
}
