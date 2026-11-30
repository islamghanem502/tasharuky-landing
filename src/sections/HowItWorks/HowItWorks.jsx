import { useRef } from 'react'
import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { steps } from '../../data/site'
import { gsap, onceInView, reduced, useGSAP } from '../../lib/gsap'

const STEP = 0.8 // s the gold line takes from one step to the next

// The donation's journey on deep teal, with a curved bottom that reaches into the next section.
// When the steps are seen, one GSAP timeline lights each number in turn and fills the line to the next.
export default function HowItWorks() {
  const root = useRef(null)

  useGSAP(
    () => {
      const numbers = gsap.utils.toArray('.how-number')
      const fills = gsap.utils.toArray('.how-fill')
      const lit = { backgroundColor: '#f3c75a', borderColor: '#f3c75a', color: '#21293b', boxShadow: '0 0 0 7px rgb(243 199 90 / 0.18)' }
      if (reduced()) {
        gsap.set(numbers, lit)
        gsap.set(fills, { scale: 1 })
        return
      }
      // the line runs across on wide screens and down on phones
      const mm = gsap.matchMedia()
      mm.add({ wide: '(min-width: 769px)', narrow: '(max-width: 768px)' }, ({ conditions }) => {
        const axis = conditions.wide ? 'scaleX' : 'scaleY'
        const tl = gsap.timeline({ scrollTrigger: onceInView('.how-steps', 0.4) })
        numbers.forEach((n, i) => {
          tl.to(n, { ...lit, duration: 0.4, ease: 'power1.out' }, i * STEP)
          if (fills[i]) tl.fromTo(fills[i], { [axis]: 0 }, { [axis]: 1, duration: STEP, ease: 'none' }, i * STEP + 0.2)
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="how"
      className="section-y sheet bg-teal-dark text-white after:absolute after:inset-x-0 after:top-[calc(100%-1px)] after:h-[calc(var(--curve)+1px)] after:bg-inherit after:[clip-path:ellipse(58%_100%_at_50%_0)] after:content-['']"
    >
      <div className="wrap">
        <SectionHeader
          center
          dark
          eyebrow="آلية العمل"
          title={
            <>
              كيف <Underline tone="fill-mark">يصل تبرعك؟</Underline>
            </>
          }
          text="نطلق المشاريع ونديرها مباشرة أو مع شركاء تنفيذ معتمدين، ونوثّق كل مرحلة حتى يصل الدعم لمستحقيه."
        />

        <ol className="how-steps m-0 grid list-none grid-cols-1 gap-[22px] p-0 [--gap:22px] md:grid-cols-4 md:gap-8 md:[--gap:32px]">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[44px_1fr] gap-x-3.5 text-start md:block md:text-center"
            >
              {/* the line to the next step: dashed under, gold over it once it fills */}
              {i < steps.length - 1 && (
                <>
                  <span
                    className="absolute top-[52px] right-[21px] h-[calc(100%+var(--gap)-60px)] w-0.5 bg-[repeating-linear-gradient(to_bottom,rgb(255_255_255/0.3)_0_6px,transparent_6px_12px)] md:top-[25px] md:right-[calc(50%+34px)] md:h-0.5 md:w-[calc(100%+var(--gap)-68px)] md:bg-[repeating-linear-gradient(to_left,rgb(255_255_255/0.3)_0_6px,transparent_6px_12px)]"
                    aria-hidden="true"
                  />
                  <span
                    className="how-fill absolute top-[52px] right-[21px] h-[calc(100%+var(--gap)-60px)] w-0.5 origin-top scale-y-0 bg-mark md:top-[25px] md:right-[calc(50%+34px)] md:h-0.5 md:w-[calc(100%+var(--gap)-68px)] md:origin-right md:scale-x-0 md:scale-y-100"
                    aria-hidden="true"
                  />
                </>
              )}
              <span className="how-number relative z-[1] row-span-2 grid size-11 place-items-center rounded-full border-[1.5px] border-white/35 bg-teal-dark text-[17px] font-extrabold md:mx-auto md:mb-[18px] md:size-[52px] md:text-xl">
                {i + 1}
              </span>
              <h3 className="text-[19px] font-extrabold">{step.title}</h3>
              <p className="mt-0.5 text-[15px] text-white/72 md:mx-auto md:mt-1.5 md:max-w-[18em]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
