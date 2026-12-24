// Content types. Pages get these as props.

// href: '#section' on the home page, or a page path without the language base ('/projects')
export type NavLink = { label: string; href: string }

export type SiteContent = {
  name: string
  slogan: { lead: string; rest: string }
  nav: NavLink[]
}

export type HeroPhoto = { src: string; alt: string }

export type Hero = {
  text: string
  primary: NavLink
  secondary: NavLink
  photos: HeroPhoto[] // square, seen through the ridges of the print
  press: { hint: string; done: string } // the print you press and hold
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
