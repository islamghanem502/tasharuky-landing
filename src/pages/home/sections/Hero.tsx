import Button from '@/components/shared/Button'
import Hands from '@/pages/home/sections/art/Hands'
import type { HeroContent } from '@/types/content'

type Props = { content: HeroContent }

// Two worlds and one Eid envelope between them. Title, envelope and button share one line down the middle.
// On wide screens every size follows --pic, the width of the picture, so the text always fits between the two people.
export default function Hero({ content }: Props) {
  const { title, text, cta, photo } = content

  return (
    <section className="hero grid min-h-svh items-center overflow-hidden bg-sky">
      <div className="relative flex min-h-svh min-w-0 flex-col items-center justify-evenly gap-8 pt-24 pb-10 text-center wide:block wide:h-[calc(var(--pic)*0.44)] wide:min-h-0 wide:p-0">
        <div className="px-5 wide:absolute wide:inset-x-0 wide:top-[calc(var(--pic)*0.076)] wide:px-0">
          <h1 className="text-[clamp(3rem,15.5vw,6.5rem)] leading-[1.16] font-black en:text-[clamp(2.4rem,11.5vw,5rem)] wide:text-[calc(var(--pic)*0.05)] wide:en:text-[calc(var(--pic)*0.036)]">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-3 max-w-[24ch] text-xl font-medium text-balance wide:max-w-[calc(var(--pic)*0.26)] wide:text-[clamp(1rem,calc(var(--pic)*0.0125),2rem)]">
            {text}
          </p>
        </div>
        <Hands photo={photo} className="wide:absolute wide:inset-x-0 wide:top-[calc(var(--pic)*0.0476)]" />
        <Button
          href={cta.href}
          className="wide:absolute wide:top-[calc(var(--pic)*0.376)] wide:left-1/2 wide:h-[clamp(2.75rem,calc(var(--pic)*0.036),5rem)] wide:-translate-x-1/2 wide:px-[calc(var(--pic)*0.025)] wide:text-[clamp(1rem,calc(var(--pic)*0.013),2rem)]"
        >
          {cta.label}
        </Button>
      </div>
    </section>
  )
}
