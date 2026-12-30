export type Photo = {
  src: string
  small: string // about 1000px wide, for phones
  width: number
  height: number
  alt: string
}

export type Action = { label: string; href: string }

export type SiteContent = { name: string }

export type HeroContent = {
  title: string[] // one item per line
  text: string
  cta: Action
  photo: Photo
}

export type HomeContent = { hero: HeroContent }
