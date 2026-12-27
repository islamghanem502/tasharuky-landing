import type { NavLink, SiteContent } from '@/types/content'

// Policy links, for the menu and the footer
const policies: NavLink[] = [
  { label: 'Refund policy', href: '/policies/refund' },
  { label: 'Privacy policy', href: '/policies/privacy' },
  { label: 'Terms and conditions', href: '/policies/terms' },
  { label: 'Anti-money laundering policy', href: '/policies/aml' },
]

// Site content, English: menu, footer and contact details. TODO: the organization confirms the slogan.
export const site: SiteContent = {
  name: 'Humanitarian Impact Organization',
  slogan: { lead: 'Impact..', rest: 'from kindness to humankind' },
  nav: [
    {
      label: 'About us',
      children: [
        { label: 'The organization', href: '#about' },
        { label: 'Our promise', href: '#promise' },
        { label: 'Join us', href: '/join' },
      ],
    },
    { label: 'How it works', children: [{ label: 'The steps', href: '/how-it-works' }, ...policies] },
    {
      label: 'Our work',
      expand: true,
      flat: true,
      children: [
        { label: 'Campaigns', href: '/campaigns' },
        { label: 'What we do', href: '/sectors' },
        { label: 'Success stories', href: '/stories' },
      ],
    },
    {
      label: 'Media',
      expand: true,
      children: [
        { label: 'News', href: '/news' },
        { label: 'Videos', href: '/videos' },
      ],
    },
    { label: 'Contact', href: '/contact' },
  ],
  give: { label: 'Leave your mark', short: 'Give', href: '/campaigns' },
  // TODO: placeholders from here down, replace with the organization's details
  tagline: 'A non-profit humanitarian organization that brings help to those who need it and puts their dignity first.',
  policies,
  contact: {
    whatsapp: { label: 'Message us on WhatsApp', href: '#contact' },
    phone: { label: '+00 000 000 0000', href: '#contact' },
    email: { label: 'info@athar.example', href: '#contact' },
    address: '12 Humanity Street, City, Country',
    hours: 'Sunday to Thursday, 9 am to 5 pm',
    registration: 'Registration number: 000000',
  },
  socials: [
    { id: 'facebook', label: 'Facebook', href: '#contact' },
    { id: 'instagram', label: 'Instagram', href: '#contact' },
    { id: 'x', label: 'X', href: '#contact' },
    { id: 'youtube', label: 'YouTube', href: '#contact' },
  ],
}
