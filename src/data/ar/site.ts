import type { SiteContent } from '@/types/content'

// Only links of the campaign. TODO: add `href` to the others when they are ready.
export const site: SiteContent = {
  name: 'تشاركي للعيد',
  nav: [{ label: 'حملات العيد', href: '#campaigns' }, { label: 'عن تشاركي', href: '#about' }, { label: 'كيف تصل؟', href: '#how' }, { label: 'تواصل معنا' }],
  give: { label: 'قدّم عيديتك', href: '#campaigns' },
}
