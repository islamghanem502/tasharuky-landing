// Content types. Pages get these as props.

export type NavLink = { label: string; href: string }

export type SocialId = 'facebook' | 'instagram' | 'telegram' | 'whatsapp' | 'x' | 'tiktok'
export type Social = { id: SocialId; label: string; href: string }

export type Contact = {
  title: string // footer heading, where the nav's contact link lands
  accent: string // underlined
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

// Brand icon keys
export type IconName =
  | 'family'
  | 'water'
  | 'food'
  | 'veg'
  | 'cash'
  | 'support'
  | 'health'
  | 'empower'
  | 'education'
  | 'people'
  | 'parcel'
  | 'place'
  | 'pick'
  | 'secure'
  | 'deliver'
  | 'report'

// A campaign; its page and payment are ours to build
export type Campaign = {
  id: number // links to its page are built from it
  title: string
  category: 'food' | 'health' // as the platform files it
  icon: IconName
  image: string // TODO: the campaign's own field photo
  raised: number // USD
  target: number // USD
  donors?: number
  ends?: string // last day, yyyy-mm-dd
  summary?: string // one line on what it gives, featured card only
  sample?: true // made up to fill the row: replace with a real campaign
}

// Home section text; the list itself is shared with the campaigns page
export type Campaigns = {
  lead: string // small line above the title
  title: string
  accent: string // last words, underlined
  text: string
}

// Campaigns page intro
export type CampaignsPage = {
  lead: string // small line above the title
  title: string
  accent: string // last words, underlined
  text: string // also the page's meta description
}

export type Goal = { id: string; title: string; text: string; icon: IconName }

export type Vision = {
  text: string // vision statement
  goalsTitle: string
  goals: Goal[]
}

export type About = {
  title: string
  accent: string // last words, underlined
  text: string
  area: string
  since: number
  serves: { title: string; text: string } // who we serve
  fields: { icon: IconName; label: string }[] // what we work in
  figures: { value: number; label: string }[] // from the site's counters
  image: Image
}

export type Image = { src: string; alt: string }

export type Slide = Image & { caption: string; focus?: string } // focus: CSS object-position

export type Hero = {
  tag: string // short line above the headline
  lead: string // first headline line
  accent: string // second line, in light green
  text: string
  slides: Slide[] // field photos behind the words
  donateLabel: string
  secondary: NavLink // the quieter second action
}

export type Stat = {
  value: number
  label: string
  icon: IconName
  plus?: boolean // shown as 1,250+
  money?: boolean // shown as $1,250
}

export type Impact = {
  title: string
  note: string // short line under the title
  stats: Stat[] // three
}

// How a contribution reaches a family
export type Steps = {
  lead: string // small line above the title
  title: string
  accent: string // last words, underlined
  text: string
  items: { icon: IconName; title: string; text: string }[] // four, in order
}

// Strip of field photos
export type Field = {
  lead: string // small line above the title
  title: string
  accent: string // last words, underlined
  text: string
  photos: Image[]
}

export type Closing = {
  lead: string // small line above the title
  title: string
  accent: string // underlined
  text: string
  cta: string // button label; it goes to site.donateHref
}

export type HomeContent = {
  hero: Hero
  impact: Impact
  about: About
  vision: Vision
  campaigns: Campaigns
  steps: Steps
  field: Field
  closing: Closing
}
