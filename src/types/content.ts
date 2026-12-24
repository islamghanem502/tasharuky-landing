// Content types. Pages get these as props.

// href: '#section' on the home page, or a page path without the language base ('/projects')
export type NavLink = { label: string; href: string }

export type SiteContent = {
  name: string
  slogan: { lead: string; rest: string }
  nav: NavLink[]
}

// Square, 1000 px or more
export type HeroPhoto = { id: 'dignity' | 'mercy' | 'growth'; src: string; alt: string }

export type Hero = {
  text: string
  primary: NavLink
  secondary: NavLink
  photos: HeroPhoto[] // one after the other, by themselves
}

// Section heading: the last words carry the accent colour
export type Heading = { lead: string; title: string; accent: string; text: string }

export type WordTone = 'gold' | 'blue' | 'crimson'
export type Word = { id: string; tone: WordTone; word: string; text: string }
export type NameContent = Heading & { words: Word[]; promise: string }

// photo.at: the part of the picture to keep, as CSS object-position
export type Campaign = {
  id: string
  tone: WordTone // of the disc that holds its print
  category: string
  title: string
  text: string
  photo: { src: string; alt: string; at: string }
  raised: number // USD
  target: number // USD
}
export type CampaignsContent = Heading & { list: Campaign[]; note?: string }

export type Value = { id: string; title: string; text: string }
export type ValuesContent = Heading & { list: Value[] } // seven, one per ridge of the print

export type Step = { id: string; title: string; text: string }
export type JourneyContent = Heading & { steps: Step[] }

export type HomeContent = {
  hero: Hero
  campaigns: CampaignsContent
  name: NameContent
  values: ValuesContent
  journey: JourneyContent
}
