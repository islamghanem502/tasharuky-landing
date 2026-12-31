import type { SiteContent } from '@/types/content'

// Only links of the campaign. TODO: add `href` to the others when they are ready.
export const site: SiteContent = {
  name: 'Tasharuky For Eid',
  nav: [{ label: 'The campaign' }, { label: 'Eid campaigns', href: '#campaigns' }, { label: 'How it arrives' }, { label: 'Contact' }],
  give: { label: 'Give an Eid gift', href: '#campaigns' },
}
