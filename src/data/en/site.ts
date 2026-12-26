import type { SiteContent } from '@/types/content'

// Site content, English. The slogan is our translation: to confirm with the organization.
export const site: SiteContent = {
  name: 'Humanitarian Impact Organization',
  slogan: { lead: 'Impact..', rest: 'from kindness to humankind' },
  nav: [
    { label: 'Campaigns', href: '#campaigns' },
    { label: 'Who we are', href: '#about' },
    { label: 'What we do', href: '#fields' },
    { label: 'Our values', href: '#values' },
    { label: 'The journey', href: '#journey' },
  ],
  give: { label: 'Give now', href: '#campaigns' },
}
