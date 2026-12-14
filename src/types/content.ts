// Content types. Pages get these as props.

export type NavLink = { label: string; href: string }

export type SocialId = 'facebook' | 'instagram' | 'telegram' | 'whatsapp' | 'x' | 'tiktok'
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
  tagline: string // footer line under the logo
  nav: NavLink[]
  donateHref: string
  contact: Contact
  socials: Social[]
}

export type Quote = { text: string; source: string }

export type ProjectStatus = 'ongoing' | 'completed'

// Brand icon keys
export type IconName = 'family' | 'water' | 'food' | 'veg' | 'cash' | 'support' | 'health' | 'empower' | 'education' | 'people' | 'parcel' | 'place'

export type Project = {
  id: string
  title: string
  summary: string
  image: string
  goals: string[]
  virtue: Quote // hadith or verse shown with the project
  status: ProjectStatus
  icon: IconName
  funding: { raised: number; target: number; donors: number } // USD, this round
  gift: { amount: number; gives: string } // what a small gift buys, in USD
  donateHref: string
  href: string // details page
}

export type Projects = {
  title: string
  accent: string // last words, underlined
  text: string
  items: Project[]
}

export type Goal = { id: string; title: string; text: string; icon: IconName }

export type Vision = {
  text: string // vision statement
  goalsTitle: string
  goals: Goal[]
}

export type Partner = { name: string; logo: string; place: string; href?: string }

export type Partners = {
  title: string
  items: Partner[]
  invite: { text: string; link: NavLink } // for groups that want to join
}

export type About = {
  title: string
  accent: string // last words, underlined
  text: string
  area: string
  since: number
  serves: { title: string; text: string } // who we serve
  image: Image
}

export type Image = { src: string; alt: string }

export type Slide = Image & { caption: string; focus?: string } // focus: CSS object-position

export type FieldStop = Image & { title: string; text: string }

export type Field = {
  tag: string
  title: string
  accent: string // last words, underlined
  text: string
  stops: FieldStop[] // in the order a donation travels
  follow: { label: string; on: SocialId[] }
}

export type Hero = {
  tag: string // handwritten line above the headline
  lead: string // first headline line
  accent: string // second line, in light green
  text: string
  slides: Slide[] // field photos in the round frame
  backdrop: string // gray field photo under the green shade
  donateLabel: string
  secondary: NavLink // the quieter second action
}

export type Dua = {
  label: string // small heading above it
  text: string // always the Arabic words
  meaning?: string // English page: the meaning under the Arabic
  source: string
}

export type Stat = {
  value: number
  label: string
  icon: IconName
  plus?: boolean // shown as 1,250+
  year?: boolean // shown as is, not counted
}

export type Impact = {
  title: string
  note: string // handwritten line under the title
  stats: Stat[] // three, one per card color
}

export type NextGoal = {
  lead: string // small line above the title
  title: string
  accent: string // underlined
  text: string
  image: Image // shown inside a drop
  funding: { raised: number; target: number } // USD
  perFamily: number // USD that covers one family
  familiesLabel: string // label for families covered so far
  donateLabel: string
  donateHref: string
  secondary: NavLink
}

export type HomeContent = {
  hero: Hero
  impact: Impact
  dua: Dua
  about: About
  vision: Vision
  projects: Projects
  field: Field
  partners: Partners
  nextGoal: NextGoal
}
