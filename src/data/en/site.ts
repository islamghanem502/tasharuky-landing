import type { SiteContent } from '@/types/content'

// Only links of the campaign. TODO: add `href` to the last two when they are ready.
export const site: SiteContent = {
  name: 'Tasharuky For Eid',
  nav: [{ label: 'The campaign', href: '#campaigns' }, { label: 'Eid gifts', href: '#eidiya' }, { label: 'How it arrives' }, { label: 'Contact' }],
  give: { label: 'Give an Eid gift', href: '#eidiya' },
}
