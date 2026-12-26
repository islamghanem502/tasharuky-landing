// Content types. Pages get these as props.

// href: '#section' on the home page, or a page path without the language base ('/projects')
export type NavLink = { label: string; href: string }

export type SiteContent = {
  name: string
  slogan: { lead: string; rest: string }
  nav: NavLink[]
  give: NavLink // the header's button
  tagline: string
  policies: NavLink[]
  contact: { whatsapp: NavLink; phone: NavLink; email: NavLink; address: string; hours: string; registration: string }
  socials: Social[]
}

export type Social = NavLink & { id: 'facebook' | 'instagram' | 'x' | 'youtube' }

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

export type AboutContent = Heading & { points: { id: string; title: string; text: string }[]; photo: { src: string; alt: string }; cta: NavLink }

export type Field = { id: 'food' | 'relief' | 'family' | 'seasonal'; title: string; text: string }
export type FieldsContent = Heading & { list: Field[]; cta: NavLink }

export type LastCallContent = Heading & { cta: NavLink }

// Photos are 3:2
export type Campaign = {
  id: string
  category: string
  title: string
  text: string // for its details, not shown on the card
  photo: { src: string; alt: string }
  raised: number // USD
  target: number // USD
  donors: number
}
export type CampaignsContent = Heading & { list: Campaign[]; note?: string }

export type Value = { id: string; title: string; text: string }
export type ValuesContent = Heading & { list: Value[] } // seven, one per ridge of the print

export type Step = { id: string; title: string; text: string }
export type JourneyContent = Heading & { steps: Step[] }

export type HomeContent = {
  hero: Hero
  campaigns: CampaignsContent
  about: AboutContent
  fields: FieldsContent
  values: ValuesContent
  journey: JourneyContent
  call: LastCallContent
}
