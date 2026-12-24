// Content types. Pages get these as props.

// href: '#section' on the home page, or a page path without the language base ('/projects')
export type NavLink = { label: string; href: string }

export type SiteContent = {
  name: string
  slogan: { lead: string; rest: string }
  nav: NavLink[]
}

// The same picture twice, square: whole, and with only the people (transparent around them)
export type HeroPhoto = { id: 'dignity' | 'mercy' | 'growth'; src: string; cut: string; alt: string }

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

export type Value = { id: string; title: string; text: string }
export type ValuesContent = Heading & { list: Value[] } // seven, one per ridge of the print

export type Step = { id: string; title: string; text: string }
export type JourneyContent = Heading & { steps: Step[] }

export type HomeContent = {
  hero: Hero
  name: NameContent
  values: ValuesContent
  journey: JourneyContent
}
