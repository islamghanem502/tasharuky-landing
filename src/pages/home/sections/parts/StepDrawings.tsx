import type { ReactNode } from 'react'
import { heart } from '@/components/shared/heart'

type Props = { className?: string }

// The three steps of an Eid gift, drawn flat like stickers. `outline` is the white edge around the drawing.
const Sticker = ({ outline, className, children }: Props & { outline: ReactNode; children: ReactNode }) => (
  <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
    <g strokeWidth="13" strokeLinejoin="round" className="fill-white stroke-white">
      {outline}
    </g>
    {children}
  </svg>
)

const paper = <rect x="12" y="27" width="96" height="68" rx="8" />

export const Envelope = ({ className }: Props) => (
  <Sticker outline={paper} className={className}>
    <g className="fill-green">{paper}</g>
    <path d="M15 32l45 35 45-35" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
    <path d={heart} transform="translate(42.4 50) scale(1.1)" className="fill-yellow" />
  </Sticker>
)

const box = (
  <>
    <rect x="22" y="52" width="76" height="54" rx="6" />
    <rect x="14" y="37" width="92" height="21" rx="6" />
  </>
)
const bow = <path d="M60 37C44 37 32 30 35 20s20-4 25 17c5-21 22-27 25-17s-9 17-25 17Z" />

export const GiftBox = ({ className }: Props) => (
  <Sticker
    outline={
      <>
        {box}
        {bow}
      </>
    }
    className={className}
  >
    <g className="fill-yellow">{box}</g>
    <path d="M22 60h76" stroke="#10231d" strokeWidth="4" opacity="0.14" />
    <path d="M53 37h14v69H53z" className="fill-green" />
    <g fill="none" strokeWidth="7" strokeLinejoin="round" className="stroke-green">
      {bow}
    </g>
  </Sticker>
)

const pin = <path d="M60 112C40 86 24 68 24 46a36 36 0 0 1 72 0c0 22-16 40-36 66Z" />

export const Pin = ({ className }: Props) => (
  <Sticker outline={pin} className={className}>
    <g className="fill-green">{pin}</g>
    <circle cx="60" cy="46" r="25" fill="#fff" />
    <path d={heart} transform="translate(42.4 31) scale(1.1)" className="fill-yellow" />
  </Sticker>
)
