import type { SiteContent } from '@/types/content'

// Only links of the campaign. TODO: add `href` to the others when they are ready.
export const site: SiteContent = {
  name: 'تشاركي للعيد',
  nav: [{ label: 'عن الحملة' }, { label: 'حملات العيد', href: '#campaigns' }, { label: 'كيف تصل؟' }, { label: 'تواصل معنا' }],
  give: { label: 'قدّم عيديتك', href: '#campaigns' },
}
