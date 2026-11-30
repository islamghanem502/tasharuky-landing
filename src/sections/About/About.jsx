import { useRef } from 'react'
import SectionHeader from '../../components/SectionHeader'
import Underline from '../../components/Underline'
import { aboutPoints, entities } from '../../data/site'
import { gsap, onceInView, reduced, useGSAP } from '../../lib/gsap'
import { LEFT_D, RIGHT_D, WINDOW_BOX, WINDOW_D } from './handsArt'

// The part of the drawing around the heart (the arms run on past it, cut by the frame).
const VIEW = '476 372 720 400'

// Text and trust points on one side; on the other, two hands slide in, meet in a heart,
// and the photo inside fades in, then takes on its colour.
export default function About() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reduced()) return
      gsap
        .timeline({ scrollTrigger: onceInView('.about-art', 0.35) })
        .from('.about-left', { x: -820, duration: 2.2, ease: 'expo.out' }, 0)
        .from('.about-right', { x: 820, duration: 2.2, ease: 'expo.out' }, 0)
        .from('.about-photo', { opacity: 0, duration: 1.2, ease: 'sine.out' }, 1.8)
        .fromTo('.about-photo', { filter: 'grayscale(1)' }, { filter: 'grayscale(0)', duration: 1.8, ease: 'sine.inOut' }, 2.6)
    },
    { scope: root },
  )

  return (
    <section ref={root} id="about" className="section-y bg-page pt-[calc(var(--section-y)+var(--curve))]">
      <div className="wrap grid grid-cols-1 items-center gap-8 desk:grid-cols-[1fr_1.1fr] desk:gap-14">
        <div>
          <SectionHeader
            title={
              <>
                منصة رقمية <Underline>للعمل الإنساني</Underline>
              </>
            }
            eyebrow="عن تشاركي"
            eyebrowBelow
            text="تشاركي توظّف التقنية والشراكات لتحويل العطاء والتكافل إلى مشاريع إنسانية فاعلة وموثوقة، بهدف الوصول إلى المجتمعات المستهدفة وإحداث أثر حقيقي ومستدام."
          />

          {/* trust points: a tatreez diamond as the bullet */}
          <ul className="-mt-2 grid list-none gap-[18px] p-0">
            {aboutPoints.map((point) => (
              <li
                key={point.title}
                className="relative ps-9 before:absolute before:top-1 before:right-0 before:size-[21px] before:bg-[url('/brand/tatreez.svg')] before:bg-contain before:bg-center before:bg-no-repeat before:content-['']"
              >
                <h3 className="text-[17px] font-extrabold">{point.title}</h3>
                <p className="mt-0.5 text-[15px] text-muted">{point.text}</p>
              </li>
            ))}
          </ul>

          {/* the two registered non-profits behind the platform */}
          <ul className="mt-7 flex list-none flex-wrap gap-2.5 p-0">
            {entities.map((e) => (
              <li key={e.name} className="grid basis-full gap-0.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 min-[561px]:basis-auto">
                <b dir="ltr" className="text-start text-xs tracking-[0.02em]">
                  {e.name}
                </b>
                <span className="text-xs text-muted">{e.place}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* the drawing, in a white frame; on tablets and phones it comes first, whole */}
        <div className="about-art -order-1 overflow-hidden rounded-[20px] border border-line bg-surface shadow-soft desk:order-none desk:rounded-3xl">
          <svg viewBox={VIEW} role="img" aria-label="يدان تلتقيان فتصنعان قلبًا" className="block h-auto w-full">
            <defs>
              <clipPath id="heart-window">
                <path d={WINDOW_D} />
              </clipPath>
            </defs>
            <image
              className="about-photo"
              href="/about/inside.webp"
              x={WINDOW_BOX.x}
              y={WINDOW_BOX.y}
              width={WINDOW_BOX.w}
              height={WINDOW_BOX.h}
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#heart-window)"
            />
            <path className="about-left fill-brick" d={LEFT_D} fillRule="evenodd" />
            <path className="about-right fill-teal" d={RIGHT_D} fillRule="evenodd" />
          </svg>
        </div>
      </div>
    </section>
  )
}
