import Button from '@/components/shared/Button'
import type { HeroContent } from '@/types/content'

type Props = { content: HeroContent }

// Two worlds and one Eid card: the giver's window up on the left, the child's broken wall down on the right.
// The file is transparent and holds the shadows of every part, so the background stays one flat colour.
// On wide screens the text sits in the corner above the child. On phones it goes above the picture.
export default function Hero({ content }: Props) {
  const { title, text, cta, photo } = content

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col items-center justify-evenly gap-6 overflow-hidden bg-teal pt-(--nav-h) pb-8 text-center text-white [--focus:var(--color-gold)] wide:justify-center wide:pb-[2svh]"
    >
      <div className="contents wide:absolute wide:end-(--gutter) wide:top-[calc(var(--nav-h)+4.5svh)] wide:z-10 wide:block wide:text-start wide:rtl:start-(--gutter) wide:rtl:end-auto">
        <div className="px-5 text-shadow-cast wide:px-0">
          <h1 className="text-[clamp(3rem,15.5vw,6.5rem)] leading-[1.16] font-black en:text-[clamp(2rem,10.2vw,5rem)] wide:text-[min(6vw,10.2svh)] wide:en:text-[min(4.3vw,7.6svh)]">
            {title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-4 max-w-[24ch] text-xl font-medium text-balance wide:mx-0 wide:mt-[2.2svh] wide:max-w-none wide:text-[clamp(1rem,min(2.7svh,1.7vw),1.9rem)]">
            {text}
          </p>
        </div>
        <Button href={cta.href} className="order-1 shadow-cast wide:mt-[3svh]">
          {cta.label}
        </Button>
      </div>
      <img
        src={photo.src}
        srcSet={`${photo.small} 1000w, ${photo.src} ${photo.width}w`}
        sizes="(min-aspect-ratio: 5/4) 84vw, 100vw"
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        fetchPriority="high"
        className="h-auto w-full px-1 wide:-mb-[calc(var(--pic)*0.045)] wide:w-(--pic) wide:px-0 wide:self-end wide:ltr:ms-[2vw] wide:ltr:self-start wide:rtl:me-[2vw]"
      />
    </section>
  )
}
