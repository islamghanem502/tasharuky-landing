import type { ReactNode, SVGProps } from 'react'

export type StickerProps = SVGProps<SVGSVGElement>

type Props = StickerProps & { outline: ReactNode } // outline: the shapes that get a white edge around them

// A flat drawing with a white edge, like a sticker, on a 120 x 120 grid
export default function Sticker({ outline, children, ...props }: Props) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" {...props}>
      <g strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" className="fill-white stroke-white">
        {outline}
      </g>
      {children}
    </svg>
  )
}
