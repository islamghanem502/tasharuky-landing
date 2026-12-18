import type { NavLink, SiteContent } from '@/types/content'

// Policy pages: in the drop-down and the footer. Text lives in policies.ts.
const policies: NavLink[] = [
  { label: 'Refund policy', href: '/policies/refund' },
  { label: 'Privacy policy', href: '/policies/privacy' },
  { label: 'Terms and conditions', href: '/policies/terms' },
  { label: 'Anti-money laundering policy', href: '/policies/aml' },
]

// Site content, English. Links match ar/site.ts.
export const site: SiteContent = {
  name: 'Gayth Alkhayre',
  tagline: 'A charity from Beit Lahia, North Gaza, bringing relief and development to the families most in need since 2023.',
  nav: [
    {
      label: 'About us',
      children: [
        { label: 'Who we are', href: '#about' },
        { label: 'Our vision', href: '#vision' },
        { label: 'Join us', href: '/join' },
      ],
    },
    { label: 'How it works', children: [{ label: 'How we work', href: '/how-it-works' }, ...policies] },
    {
      label: 'Our work',
      expand: true,
      lead: true,
      children: [
        { label: 'Campaigns', href: '/campaigns' },
        { label: 'Success stories', href: '/stories' },
        { label: 'Sectors', href: '/sectors' },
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
  legal: policies,
  donateHref: '/campaigns', // pick a campaign first
  contact: {
    title: 'Have a question?',
    accent: 'We are here to listen',
    phone: '+970594401316',
    whatsapp: 'https://wa.me/970594401316',
    email: 'contact@gaythalkhayre.org',
    address: 'Beit Lahia, North Gaza, Gaza Strip, Palestine',
    hours: '8 AM – 4 PM, Gaza time',
  },
  socials: [
    { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/970594401316' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/gaythalkhayre' },
    { id: 'x', label: 'X', href: 'https://x.com/gaythalkhayre' },
    { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@ghayth.alkhayre' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/p/Gayth-Alkhayre-%D8%BA%D9%8A%D8%AB-%D8%A7%D9%84%D8%AE%D9%8A%D8%B1-61575846037510/' },
    { id: 'telegram', label: 'Telegram', href: 'https://t.me/+axn7CbpqXDA4OWQy' },
  ],
}
