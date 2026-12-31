import type { SiteContent } from '@/types/content'

// Only links of the campaign. TODO: add `href` to the last two when they are ready.
export const site: SiteContent = {
  name: 'تشاركي للعيد',
  nav: [{ label: 'عن الحملة', href: '#campaigns' }, { label: 'باقات العيدية', href: '#eidiya' }, { label: 'كيف تصل؟' }, { label: 'تواصل معنا' }],
  give: { label: 'قدّم عيديتك', href: '#eidiya' },
}
