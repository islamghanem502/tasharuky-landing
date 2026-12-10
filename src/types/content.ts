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

export type Project = {
  id: string
  title: string
  summary: string
  image: string
  goals: string[]
  virtue: Quote // hadith or verse shown with the project
  status: ProjectStatus
}

export type Goal = { id: string; title: string; text: string }

export type Partner = { name: string; logo: string }

export type FieldPhoto = { src: string; alt: string }

export type About = {
  text: string
  vision: string
  area: string
  since: number
}

export type HomeContent = {
  about: About
  projects: Project[]
  goals: Goal[]
  field: FieldPhoto[]
  partners: Partner[]
}
