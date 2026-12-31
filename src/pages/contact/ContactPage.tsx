import Layout from '@/components/layout/Layout'
import PageMeta from '@/components/layout/PageMeta'
import PageTop from '@/components/layout/PageTop'
import Button from '@/components/shared/Button'
import Questions from '@/components/shared/Questions'
import { useLocale } from '@/i18n/locale'
import type { ContactPageContent, QuestionsContent, SiteContent } from '@/types/content'

type Props = { site: SiteContent; content: ContactPageContent; questions: QuestionsContent }

const label = 'text-base font-bold text-green'

// How to reach us, then the quick questions
export default function ContactPage({ site, content, questions }: Props) {
  const { t } = useLocale()
  const { title, text, email, write, address, follow } = content
  const { contact } = site

  return (
    <Layout site={site}>
      <PageMeta title={`${title} | ${site.name}`} text={text} />
      <PageTop title={title} text={text} />

      <div className="wrap pt-6 pb-(--section-y)">
        <div className="grid gap-x-10 gap-y-7 rounded-[30px] bg-white p-6 shadow-cast sm:p-8 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <h2 className={label}>{email}</h2>
            <p dir="ltr" className="mt-1 text-xl/relaxed font-bold text-ink sm:text-2xl/relaxed rtl:text-right">
              {contact.email}
            </p>
            <Button href={`mailto:${contact.email}`} className="mt-4">
              {write}
            </Button>
          </div>
          <div>
            <h2 className={label}>{address}</h2>
            <address dir="ltr" className="mt-1 max-w-[16rem] font-['Alexandria_Variable'] text-base/[1.8] text-ink/80 not-italic rtl:text-right">
              {contact.address}
            </address>
          </div>
          <div>
            <h2 className={label}>{follow}</h2>
            <ul className="mt-1">
              {contact.social.map(({ name, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block py-1 text-base/relaxed text-ink/80 underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-green hover:decoration-green"
                  >
                    {t.follow[name]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Questions content={questions} className="bg-shade section-y" />
    </Layout>
  )
}
