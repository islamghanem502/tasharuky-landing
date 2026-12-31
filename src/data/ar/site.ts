import type { SiteContent } from '@/types/content'

// Address and accounts from tasharuky.org and tasharuky.com
export const site: SiteContent = {
  name: 'تشاركي للعيد',
  nav: [
    { label: 'حملات العيد', href: '/#campaigns' },
    { label: 'عن تشاركي', href: '/#about' },
    { label: 'كيف تصل؟', href: '/#how' },
    { label: 'تواصل معنا', href: '/contact' },
  ],
  give: { label: 'قدّم عيديتك', href: '/#campaigns' },
  footer: {
    text: 'حملة عيد الفطر من تشاركي، لأطفال غزة.',
    groups: [
      {
        title: 'الحملة',
        links: [
          { label: 'حملات العيد', href: '/#campaigns' },
          { label: 'كيف تصل عيديتك؟', href: '/#how' },
          { label: 'أسئلة سريعة', href: '/#questions' },
        ],
      },
      {
        title: 'تشاركي',
        links: [
          { label: 'عن تشاركي', href: '/about' },
          { label: 'تواصل معنا', href: '/contact' },
          { label: 'سياسة الخصوصية', href: '/privacy' },
          { label: 'الشروط والأحكام', href: '/terms' },
          { label: 'سياسة الاسترداد', href: '/refund-policy' },
        ],
      },
    ],
    legal: 'Tasharuky Global Foundation Inc.\u200E منظمة غير ربحية مسجّلة في ولاية وايومنغ الأمريكية، معفاة من الضرائب \u200E501(c)(3)\u200E.',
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
