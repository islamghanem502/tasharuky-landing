import type { ReactNode } from 'react'
import { heart } from '@/components/shared/heart'
import Sticker, { type StickerProps } from '@/components/shared/Sticker'
import type { GiftIcon } from '@/types/content'

const honey = '#f2a93b' // biscuit and teddy bear
const brown = '#a8620f'

const dress = <path d="M43 14Q60 28 77 14L106 40L91 57L81 49L83 62L104 102Q60 116 16 102L37 62L39 49L29 57L14 40Z" />
const note = <rect x="28" y="12" width="64" height="50" rx="5" />
const paper = <rect x="12" y="38" width="96" height="66" rx="8" />
const crate = <path d="M14 60H106L98 104Q97 109 92 109H28Q23 109 22 104Z" />
const apple = <circle cx="36" cy="48" r="15" />
const bread = <rect x="52" y="12" width="17" height="56" rx="8.5" transform="rotate(8 60 40)" />
const bottle = <path d="M80 16h11v10q7 4 7 13v26H73V39q0-9 7-13Z" />
const plate = <path d="M8 88H112Q107 108 86 108H34Q13 108 8 88Z" />
const biscuits = [
  [38, 72],
  [82, 72],
  [60, 38],
].map(([x, y]) => <circle key={x} cx={x} cy={y} r="24" />)
const teddy = (
  <>
    <circle cx="36" cy="24" r="12" />
    <circle cx="84" cy="24" r="12" />
    <circle cx="60" cy="42" r="30" />
    <circle cx="31" cy="82" r="10" />
    <circle cx="89" cy="82" r="10" />
    <ellipse cx="60" cy="90" rx="28" ry="22" />
  </>
)
const lollipop = <circle cx="46" cy="42" r="32" />
const stick = <path d="M57 74L68 108" fill="none" />
const candy = (
  <>
    <circle cx="88" cy="84" r="14" />
    <path d="M78 84L64 73V95ZM98 84L112 73V95Z" />
  </>
)
const shoe = <path d="M14 44Q28 54 43 40L68 64Q78 72 99 73Q109 75 109 92H14Z" />
const sole = <rect x="9" y="86" width="103" height="15" rx="7.5" />
const balloon = (x: number, y: number) => <path d={`M${x} ${y - 25}c13 0 20 10 20 22 0 14-10 25-17 28l2 5h-10l2-5c-7-3-17-14-17-28 0-12 7-22 20-22Z`} />
const balloons = [balloon(34, 38), balloon(86, 36), balloon(60, 52)]

// What each gift looks like: the shapes inside its white edge, and the drawing
const drawings: Record<GiftIcon, { outline: ReactNode; art: ReactNode }> = {
  clothes: {
    outline: dress,
    art: (
      <>
        <g className="fill-red">{dress}</g>
        <path d="M43 14Q60 28 77 14L71 30Q60 38 49 30Z" fill="#fff" />
        <path d="M39 56H81L84 66H36Z" className="fill-yellow" />
        <g fill="#fff">
          <circle cx="45" cy="82" r="3.6" />
          <circle cx="62" cy="92" r="3.6" />
          <circle cx="76" cy="79" r="3.6" />
          <circle cx="31" cy="97" r="3.6" />
          <circle cx="90" cy="96" r="3.6" />
        </g>
      </>
    ),
  },
  eidiya: {
    outline: (
      <>
        {note}
        {paper}
      </>
    ),
    art: (
      <>
        <g className="fill-green">{note}</g>
        <circle cx="60" cy="30" r="9" fill="#fff" opacity="0.85" />
        <g className="fill-red">{paper}</g>
        <path d="M15 43l45 33 45-33" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
        <path d={heart} transform="translate(42.4 60) scale(1.1)" className="fill-yellow" />
      </>
    ),
  },
  basket: {
    outline: (
      <>
        {apple}
        {bread}
        {bottle}
        {crate}
      </>
    ),
    art: (
      <>
        <g className="fill-red">{apple}</g>
        <path d="M36 35q2-9 11-9-1 9-11 9Z" className="fill-green" />
        <g fill={honey}>{bread}</g>
        <path d="M58 25l9 4M56 37l9 4" stroke={brown} strokeWidth="3" strokeLinecap="round" />
        <g className="fill-green">{bottle}</g>
        <path d="M73 42h25v11H73z" fill="#fff" />
        <g className="fill-yellow">{crate}</g>
        <path d="M17 76H103M20 92H100" stroke="#10231d" strokeWidth="3.5" opacity="0.16" />
      </>
    ),
  },
  cakes: {
    outline: (
      <>
        {biscuits}
        {plate}
      </>
    ),
    art: (
      <>
        <g fill={honey}>{biscuits}</g>
        <g fill="none" stroke={brown} strokeWidth="3" strokeLinecap="round">
          {[
            [38, 72],
            [82, 72],
            [60, 38],
          ].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle r="6" />
              <path d="M0-12v-5M0 12v5M12 0h5M-12 0h-5M8.5-8.5l3.5-3.5M-8.5 8.5l-3.5 3.5M8.5 8.5l3.5 3.5M-8.5-8.5l-3.5-3.5" />
            </g>
          ))}
        </g>
        <g className="fill-red">{plate}</g>
        <path d="M14 95H106" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 9" opacity="0.8" />
      </>
    ),
  },
  toy: {
    outline: teddy,
    art: (
      <>
        <g fill={honey}>{teddy}</g>
        <g fill="#ffe4b0">
          <circle cx="36" cy="24" r="5.5" />
          <circle cx="84" cy="24" r="5.5" />
          <ellipse cx="60" cy="52" rx="14" ry="11" />
        </g>
        <g className="fill-ink">
          <circle cx="48" cy="38" r="3.8" />
          <circle cx="72" cy="38" r="3.8" />
          <ellipse cx="60" cy="47" rx="5" ry="3.6" />
        </g>
        <path d="M54 54q6 5 12 0" fill="none" strokeWidth="2.6" strokeLinecap="round" className="stroke-ink" />
        <path d={heart} transform="translate(44 76) scale(1)" className="fill-red" />
      </>
    ),
  },
  sweets: {
    outline: (
      <>
        {lollipop}
        {stick}
        {candy}
      </>
    ),
    art: (
      <>
        <g strokeWidth="7" strokeLinecap="round" className="stroke-yellow">
          {stick}
        </g>
        <g className="fill-red">{lollipop}</g>
        <path d="M46 42c0-7 11-6 11 3 0 11-15 14-21 5-7-12 3-26 17-24 15 2 22 17 15 30" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <g className="fill-green">{candy}</g>
        <path d="M82 78q5 6 0 12M92 77q5 7 0 14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </>
    ),
  },
  shoes: {
    outline: (
      <>
        {shoe}
        {sole}
      </>
    ),
    art: (
      <>
        <g className="fill-green">{shoe}</g>
        <path d="M14 44Q22 50 30 49V88H14Z" className="fill-red" />
        <path d="M49 47l-8 9M58 56l-8 9M67 64l-7 9" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <g className="fill-yellow">{sole}</g>
      </>
    ),
  },
  balloons: {
    outline: (
      <>
        <path d="M34 72L60 112L86 70M60 86V112" fill="none" />
        {balloons}
      </>
    ),
    art: (
      <>
        <path d="M34 72L60 112L86 70M60 86V112" fill="none" strokeWidth="2.6" strokeLinejoin="round" className="stroke-ink" opacity="0.55" />
        <g className="fill-red">{balloons[0]}</g>
        <g className="fill-green">{balloons[1]}</g>
        <g className="fill-yellow">{balloons[2]}</g>
        <path d="M22 31q1-8 7-10M74 29q1-8 7-10M48 45q1-8 7-10" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      </>
    ),
  },
}

type Props = StickerProps & { icon: GiftIcon }

export default function GiftDrawing({ icon, ...props }: Props) {
  const { outline, art } = drawings[icon]
  return (
    <Sticker outline={outline} {...props}>
      {art}
    </Sticker>
  )
}
