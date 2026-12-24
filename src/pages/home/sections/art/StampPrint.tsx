import type { HeroPhoto } from '@/types/content'
import PressedPrint, { type Look } from './PressedPrint'

type Props = { photos: HeroPhoto[] }

const look: Look = {
  round: { light: 1.6, press: 1.7, whole: 3, lift: 1.1, touch: 2 },
  landing: 2.1,
  spread: [0.8, 0.9],
  finger: 0.6,
  lean: 0.46,
  shift: -0.055,
  // large, in the bottom corner, cut by the two edges of the hero
  place: (w, h) => {
    const half = Math.min(w * 0.5, h * 0.39)
    return [half * 0.775, h - half * 0.98, half]
  },
}

// As if someone pressed a thumb on the hero itself: a finger's shadow comes in from the corner, hits the page and leaves
// its print there, over the edges of the hero
export default function StampPrint({ photos }: Props) {
  return (
    <PressedPrint
      photos={photos}
      look={look}
      className="pointer-events-none relative -mt-8 aspect-[1/1.2] w-full side:absolute side:inset-y-0 side:left-0 side:mt-0 side:aspect-auto side:w-1/2 ltr:side:right-0 ltr:side:left-auto"
      plainClassName="absolute bottom-[-5%] left-[-7%] aspect-[1/1.2] h-[82%] rounded-[48%] object-cover ltr:right-[-7%] ltr:left-auto"
    />
  )
}
