import type { ReactNode } from 'react'

// Gayth line drawings: the logo's leaf hand, wheat, a sprout, water, olive.
// Stroked with currentColor; size and color come from className.

export type ArtName = 'hand' | 'wheat' | 'sprout' | 'water' | 'olive'

const art: Record<ArtName, { box: string; body: ReactNode }> = {
  // leaf-fingered hand from the logo
  hand: {
    box: '0 0 48 60',
    body: (
      <>
        <path d="M16.2 60C15.6 51.5 15.2 47 15.6 44M16.4 39.5C16.6 37.5 16.8 36.5 16.4 35.4M32.7 36.5C33.4 39 33.6 42 33.2 46C32.8 50.5 32 55 31.6 60" />
        <path transform="translate(18.6 35) rotate(-17)" d="M-2.3 0C-2.3 -11.8 -1.1 -17.1 0 -19C1.1 -17.1 2.3 -11.8 2.3 0" />
        <path transform="translate(22.8 33.2) rotate(-5)" d="M-2.3 0C-2.3 -14.3 -1.1 -20.7 0 -23C1.1 -20.7 2.3 -14.3 2.3 0" />
        <path transform="translate(27 33.6) rotate(6)" d="M-2.3 0C-2.3 -13 -1.1 -18.9 0 -21C1.1 -18.9 2.3 -13 2.3 0" />
        <path transform="translate(30.6 35.6) rotate(18)" d="M-2.3 0C-2.3 -9.9 -1.1 -14.4 0 -16C1.1 -14.4 2.3 -9.9 2.3 0" />
        <path transform="translate(15.8 42) rotate(-62)" d="M-2.2 0C-2.2 -8.1 -1.1 -11.7 0 -13C1.1 -11.7 2.2 -8.1 2.2 0" />
      </>
    ),
  },
  wheat: {
    box: '0 0 48 48',
    body: (
      <>
        <path d="M24 48V11M24 38C20 37 17 34 16 30M24 8V3M20 8l-2-4M28 8l2-4" />
        <path d="M24 15C21 14 19.5 11 20 8C23 9 24.5 12 24 15ZM24 15C27 14 28.5 11 28 8C25 9 23.5 12 24 15Z" />
        <path d="M24 22C21 21 19 18 19.5 15C22.5 16 24.5 19 24 22ZM24 22C27 21 29 18 28.5 15C25.5 16 23.5 19 24 22Z" />
        <path d="M24 29C21 28 19 25 19.5 22C22.5 23 24.5 26 24 29ZM24 29C27 28 29 25 28.5 22C25.5 23 23.5 26 24 29Z" />
      </>
    ),
  },
  sprout: {
    box: '0 0 48 48',
    body: <path d="M24 48V24M24 32C16 32 11.5 26 12 19C20 19 24 24.5 24 32ZM24 27C32 27 36.5 21 36 14C28 14 24 19.5 24 27Z" />,
  },
  // a drop landing on water
  water: {
    box: '0 0 48 48',
    body: (
      <>
        <path d="M24 4C24 4 13 18 13 27A11 11 0 0 0 35 27C35 18 24 4 24 4Z" />
        <path d="M19 28A5 5 0 0 0 23 33" />
        <path d="M6 44C12 41 17 41 24 44C31 47 36 47 42 44" />
      </>
    ),
  },
  olive: {
    box: '0 0 48 64',
    body: (
      <>
        <path d="M24 64C24 46 26 28 32 4" />
        <path d="M24.5 52C18 50 15 45 15.5 40C21 42 24 46 24.5 52ZM25 42C31 40 34 35 33.5 30C28 32 25 36 25 42Z" />
        <path d="M26 32C20 30 17.5 25 18 20C23.5 22 26 26 26 32ZM28 22C33.5 20 36 15 35.5 10C30.5 12 28 16 28 22Z" />
        <ellipse cx="18" cy="56" rx="2.6" ry="3.4" />
        <ellipse cx="34" cy="44" rx="2.6" ry="3.4" />
      </>
    ),
  },
}

export default function LineArt({ name, className }: { name: ArtName; className?: string }) {
  const { box, body } = art[name]
  return (
    <svg
      aria-hidden="true"
      viewBox={box}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {body}
    </svg>
  )
}
