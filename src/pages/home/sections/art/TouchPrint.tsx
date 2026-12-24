import type { HeroPhoto } from '@/types/content'
import PressedPrint, { type Look } from './PressedPrint'

type Props = { photos: HeroPhoto[] }

const look: Look = {
  round: { light: 1.6, press: 1.9, whole: 3, lift: 1.2, touch: 1.7 },
  landing: 2,
  spread: [2, 1.7],
  lean: 0.16,
  place: (w, h) => [w / 2, h / 2, w * 0.43],
}

// The whole print, beside the words
export default function TouchPrint({ photos }: Props) {
  return (
    <PressedPrint
      photos={photos}
      look={look}
      className="relative mx-auto mt-2 aspect-[1/1.2] w-[min(96%,48svh)] side:absolute side:bottom-[-2%] side:left-[4.5vw] side:mt-0 side:w-[min(44vw,78svh,750px)] ltr:side:right-[4.5vw] ltr:side:left-auto"
      plainClassName="absolute inset-[7%] h-[86%] w-[86%] rounded-[48%] object-cover"
    />
  )
}
