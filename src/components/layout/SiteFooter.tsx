import { EnvelopeSimple, FacebookLogo, InstagramLogo, YoutubeLogo } from '@phosphor-icons/react'
import Logo from '@/components/brand/Logo'
import Link from '@/components/shared/Link'
import { useLocale } from '@/i18n/locale'
import type { SiteContent } from '@/types/content'

const icons = { facebook: FacebookLogo, instagram: InstagramLogo, youtube: YoutubeLogo }

type Props = { site: SiteContent }

// Site footer
export default function SiteFooter({ site }: Props) {
  const { t } = useLocale()
  const { name, footer, contact } = site

  return (
    <footer className="bg-footer text-white [--focus:var(--color-yellow)]">
      <div className="wrap grid gap-x-10 gap-y-8 py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-20">
        <div>
          <Logo title={name} light className="h-10" />
          <p className="mt-4 max-w-[24rem] text-[15px]/relaxed text-white/85">{footer.text}</p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold transition-colors hover:text-yellow"
          >
            <EnvelopeSimple aria-hidden="true" weight="bold" className="size-5 text-yellow" />
            <span dir="ltr">{contact.email}</span>
          </a>
          <ul className="mt-1 flex gap-2">
            {contact.social.map(({ name, href }) => {
              const Icon = icons[name]
              return (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t.follow[name]}
                    className="grid size-11 place-items-center rounded-full ring-[1.5px] ring-white/30 transition-colors duration-300 ring-inset hover:bg-yellow hover:text-ink hover:ring-yellow"
                  >
                    <Icon aria-hidden="true" weight="fill" className="size-5" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <nav aria-label={name} className="grid grid-cols-2 gap-x-8 lg:gap-x-20">
          {footer.groups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-base font-bold text-yellow">{title}</h2>
              <ul className="mt-1.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="inline-block py-1.5 text-[15px]/snug text-white/85 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="wrap border-t border-white/20 py-4 text-sm/relaxed text-balance text-white/75">{footer.legal}</p>
    </footer>
  )
}
