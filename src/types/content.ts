// Content shapes. Pages and sections receive these as props; they never fetch.

export type NavLink = { label: string; href: string }

export type SocialId = 'x' | 'tiktok' | 'instagram' | 'whatsapp' | 'telegram'
export type Social = { id: SocialId; label: string; href: string }

export type Contact = {
  phone: string
  whatsapp: string
  email: string
  address: string
  hours: string
}

export type SiteContent = {
  name: string
  nav: NavLink[]
  donateHref: string
  contact: Contact
  socials: Social[]
}

export type Quote = { text: string; source: string }

export type ProjectStatus = 'ongoing' | 'completed'

// Keys of the duotone brand icons
export type IconName = 'family' | 'water' | 'food' | 'veg' | 'cash'

export type Project = {
  id: string
  title: string
  summary: string
  image: string
  goals: string[]
  virtue: Quote // hadith or verse shown with the project
  status: ProjectStatus
  icon: IconName
  funding: { raised: number; target: number } // USD, this round
  gift: { amount: number; gives: string } // what a small gift buys, in USD
  donateHref: string
}

export type Projects = {
  title: string
  accent: string // last words, underlined
  text: string
  items: Project[]
}

export type Goal = { id: string; title: string; text: string }

export type Partner = { name: string; logo: string }

export type FieldPhoto = Image

export type About = {
  title: string
  accent: string // last words, underlined
  text: string
  vision: string
  area: string
  since: number
  image: Image
  goalsTitle: string
}

export type Image = { src: string; alt: string }

export type Slide = Image & { caption: string }

export type Hero = {
  tag: string // small label above the headline
  lead: string // first headline line
  accent: string // second line, with the brush underline
  text: string
  slides: Slide[] // field photos, shown as a deck
  donateLabel: string
  secondary: NavLink // the quieter second button
}

export type Hadith = {
  narrator: string
  text: string
  highlight: string // part of text shown in color; must appear in text
  source: string
}

export type Stat = {
  value: number
  label: string
}

export type Impact = {
  title: string
  note: string
  stats: Stat[]
}

export type HomeContent = {
  hero: Hero
  impact: Impact
  hadith: Hadith
  about: About
  projects: Projects
  goals: Goal[]
  field: FieldPhoto[]
  partners: Partner[]
}
