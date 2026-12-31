import type { SiteContent } from '@/types/content'

// Menu of tasharuky.org. TODO: add `href` when the pages are ready.
export const site: SiteContent = {
  name: 'Tasharuky For Eid',
  nav: [
    { label: 'Home' },
    { label: 'About us', children: [{ label: 'About Tasharuky' }, { label: 'Legal entity' }] },
    {
      label: 'How we work',
      children: [
        { label: 'Privacy policy' },
        { label: 'Refund policy' },
        { label: 'Terms and conditions' },
        { label: 'AML policy' },
        { label: 'Child protection' },
      ],
    },
    { label: 'Projects' },
    { label: 'Areas of work' },
    { label: 'Volunteer' },
    { label: 'Contact' },
  ],
  give: { label: 'Support now' },
}
