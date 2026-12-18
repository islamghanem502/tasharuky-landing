// Content types. Pages get these as props.

// href: '#section' on the home page, or a page path without the language base ('/sectors')
export type NavLink = { label: string; href: string }

// A top-level nav entry: a link, or a drop-down group of links
// `expand`: the footer lists the group's links one by one instead of the group's name
// `lead`: the phone menu lists the group's links first, one by one, so the main pages are one tap away
export type NavItem = { label: string; href?: string; children?: NavLink[]; expand?: boolean; lead?: boolean }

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
  nav: NavItem[]
  legal: NavLink[] // policy pages, listed in the footer
  donateHref: string
  contact: Contact
  socials: Social[]
}

// Brand icon keys
export type IconName = 'family' | 'water' | 'food' | 'veg' | 'cash' | 'support' | 'health' | 'empower' | 'education' | 'people' | 'parcel' | 'place'

// A campaign; its page and payment are ours to build
export type Campaign = {
  id: number // links to its page are built from it
  title: string
  category: 'food' | 'health' | 'education' // as the platform files it
  status: 'open' | 'ended' | 'completed' // completed ones are the success stories
  icon: IconName
  image: string // TODO: the campaign's own field photo
  raised: number // USD
  target: number // USD
  donors?: number
  ends?: string // last day, yyyy-mm-dd
  impact?: string // completed only: what the sum covered, from the platform's unit price or stated goal
}

// What a campaign's own page shows; the platform serves it per campaign id
export type CampaignDetails = {
  summary: string // one line under the title, also the meta description
  story: string[] // paragraphs
  gifts?: { amount: number; text: string }[] // what a given amount does, when the platform gives a unit price
  video?: string // YouTube id of the campaign's video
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
  collage: Image // beside the statement: a collage of field photos, on the section's stone colour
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
  image: Image
}

export type Image = { src: string; alt: string }

export type Slide = Image & { caption: string; focus?: string } // focus: CSS object-position

export type Hero = {
  tag: string // short line above the headline
  lead: string // first headline line
  accent: string // second line, in light green
  text: string
  backdrop: string // grey field photo under the dark green of the hero; a -800 copy sits beside it
  slides: Slide[] // field photos in the hero slider
  donateLabel: string
  secondary: NavLink // the quieter second action
}

export type Stat = {
  value: number
  money?: boolean // shown as $1,250
  plus?: boolean // shown as +1,250
}

export type Impact = {
  title: string
  note: string // small line at the top of the card
  sentence: string // one line with the figures in it: {0}, {1}, {2} stand for stats[0..2]
  stats: Stat[] // three
}

export type HomeContent = {
  hero: Hero
  impact: Impact
  about: About
  vision: Vision
  campaigns: Campaigns
}

// Sectors page
export type Sector = {
  id: string
  icon: IconName
  title: string
  text: string
  field?: Campaign['category'] // links to that campaign filter when set
}

export type SectorsPage = {
  lead: string
  title: string
  accent: string // last words, underlined
  text: string // also the page's meta description
  sectors: Sector[]
  cta: { title: string; text: string }
}

// How it works page
export type Step = { title: string; text: string }

export type Faq = { q: string; a: string }

export type HowItWorksPage = {
  lead: string
  title: string
  accent: string
  text: string // also the page's meta description
  stepsTitle: string
  steps: Step[] // for a donor, in order
  promiseTitle: string
  promises: Step[] // what we commit to
  faqTitle: string
  faqs: Faq[]
}

// A policy page: numbered sections of paragraphs
export type Policy = {
  slug: string // /policies/<slug>
  title: string
  summary: string // meta description
  updated: string // yyyy-mm-dd
  sections: { heading: string; paragraphs: string[] }[]
}

// Contact page intro
export type ContactPage = {
  lead: string
  title: string
  accent: string // last words, underlined
  text: string // also the page's meta description
  topics?: Record<string, string> // ?topic=<key> opens the form with this text in the message (from the join page)
}

// Success stories page: the completed campaigns, with a call to join the next one
export type StoriesPage = {
  lead: string
  title: string
  accent: string // last words, underlined
  text: string // also the page's meta description
  cta: { title: string; text: string }
}

// News: short reports from the field, newest first
export type NewsPost = {
  id: number // its page is built from it
  title: string
  date: string // yyyy-mm-dd
  excerpt: string // on the card, also the page's meta description
  image: Image
  body: string[] // paragraphs
}

export type NewsPage = {
  lead: string
  title: string
  accent: string // last words, underlined
  text: string // also the page's meta description
}

// A field video from YouTube
export type Video = { id: string; title: string; poster: string }

// Videos page: the association's field videos, with a call to back a campaign
export type VideosPage = {
  lead: string
  title: string
  accent: string // last words, underlined
  text: string // also the page's meta description
  videos: Video[]
  cta: { title: string; text: string }
}

// Join page: ways to take part. `topic` is a key of the contact page's `topics`, which opens the form with that text; without it the way leads to the campaigns.
export type JoinWay = { id: 'volunteer' | 'share' | 'partner'; title: string; text: string; action: string; topic?: 'volunteer' | 'partner' }

export type JoinPage = {
  lead: string
  title: string
  accent: string // last words, underlined
  text: string // also the page's meta description
  ways: JoinWay[]
  stepsTitle: string
  steps: Step[] // what happens after a message is sent
}
