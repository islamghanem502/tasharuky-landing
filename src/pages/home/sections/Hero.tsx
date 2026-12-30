import Button from '@/components/shared/Button'
import Hands from '@/pages/home/sections/art/Hands'
import type { HeroContent } from '@/types/content'

type Props = { content: HeroContent }

// A painted wall with two openings: the child's broken one and the giver's window, one Eid envelope between them.
// Text first and picture after it on wide screens, one above the other on phones.
export default function Hero({ content }: Props) {
  const { title, text, cta, photo } = content

  return (
    <section
      id="top"
      className="brick-wall flex min-h-svh flex-col items-center justify-evenly gap-8 overflow-hidden pt-(--nav-h) pb-8 text-center text-white [--focus:var(--color-gold)] wide:grid wide:grid-cols-[31vw_minmax(0,1fr)] wide:gap-0 wide:ps-(--gutter) wide:pb-0 wide:text-start"
    >
      <div className="contents wide:block">
        <div className="px-5 text-shadow-paint wide:px-0">
          <h1 className="text-[clamp(3rem,15.5vw,6.5rem)] leading-[1.16] font-black en:text-[clamp(2.4rem,11.5vw,5rem)] wide:text-[5.9vw] wide:en:text-[4.1vw]">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-3 max-w-[24ch] text-xl font-medium text-balance wide:mx-0 wide:mt-[1vw] wide:text-[clamp(1.05rem,1.6vw,2rem)]">{text}</p>
        </div>
        <Button href={cta.href} className="order-1 wide:mt-[2.4vw]">
          {cta.label}
        </Button>
      </div>
      <Hands photo={photo} />
    </section>
  )
}
