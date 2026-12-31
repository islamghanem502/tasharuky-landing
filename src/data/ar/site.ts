import type { SiteContent } from '@/types/content'

// Menu of tasharuky.org. TODO: add `href` when the pages are ready.
export const site: SiteContent = {
  name: 'تشاركي للعيد',
  nav: [
    { label: 'الرئيسية' },
    { label: 'من نحن', children: [{ label: 'عن تشاركي' }, { label: 'الكيان القانوني' }] },
    {
      label: 'آلية العمل',
      children: [
        { label: 'سياسة الخصوصية' },
        { label: 'سياسة الاسترداد' },
        { label: 'الشروط والأحكام' },
        { label: 'مكافحة غسل الأموال' },
        { label: 'سياسة حماية الطفل' },
      ],
    },
    { label: 'المشاريع' },
    { label: 'مجالات عملنا' },
    { label: 'تطوع معنا' },
    { label: 'تواصل معنا' },
  ],
  give: { label: 'ادعم الآن' },
}
