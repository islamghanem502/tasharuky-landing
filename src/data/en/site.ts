import type { SiteContent } from '@/types/content'

// Only links of the campaign. TODO: add `href` to the others when they are ready.
export const site: SiteContent = {
  name: 'Tasharuky For Eid',
  nav: [{ label: 'Eid campaigns', href: '#campaigns' }, { label: 'About us', href: '#about' }, { label: 'How it arrives', href: '#how' }, { label: 'Contact' }],
  give: { label: 'Give an Eid gift', href: '#campaigns' },
}
