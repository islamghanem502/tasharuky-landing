import type { SiteContent } from '@/types/content'

// Address and accounts from tasharuky.org and tasharuky.com
export const site: SiteContent = {
  name: 'Tasharuky For Eid',
  nav: [
    { label: 'Eid campaigns', href: '/#campaigns' },
    { label: 'About us', href: '/#about' },
    { label: 'How it arrives', href: '/#how' },
    { label: 'Contact', href: '/contact' },
  ],
  give: { label: 'Give an Eid gift', href: '/#campaigns' },
  footer: {
    text: 'The Eid al-Fitr campaign of Tasharuky, for the children of Gaza.',
    groups: [
      {
        title: 'The campaign',
        links: [
          { label: 'Eid campaigns', href: '/#campaigns' },
          { label: 'How it arrives', href: '/#how' },
          { label: 'Quick questions', href: '/#questions' },
        ],
      },
      {
        title: 'Tasharuky',
        links: [
          { label: 'About us', href: '/about' },
          { label: 'Contact', href: '/contact' },
          { label: 'Privacy policy', href: '/privacy' },
          { label: 'Terms and conditions', href: '/terms' },
          { label: 'Refund policy', href: '/refund-policy' },
        ],
      },
    ],
    legal: 'Tasharuky Global Foundation Inc. is a nonprofit registered in Wyoming, USA, tax-exempt under section 501(c)(3).',
  },
  contact: {
    email: 'info@tasharuky.org',
    address: '5830 E 2nd St Ste 7000, Casper, WY 82609, USA',
    social: [
      { name: 'facebook', href: 'https://www.facebook.com/tasharuky' },
      { name: 'instagram', href: 'https://www.instagram.com/tasharuky_platform' },
      { name: 'youtube', href: 'https://www.youtube.com/@Tasharuky' },
    ],
  },
}
