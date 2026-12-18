import type { NavLink, SiteContent } from '@/types/content'

// Policy pages: in the drop-down and the footer. Text lives in policies.ts.
const policies: NavLink[] = [
  { label: 'سياسة استرداد المساهمات', href: '/policies/refund' },
  { label: 'سياسة الخصوصية', href: '/policies/privacy' },
  { label: 'الشروط والأحكام', href: '/policies/terms' },
  { label: 'سياسة مكافحة غسل الأموال', href: '/policies/aml' },
]

// Site content, Arabic: nav, contact, socials
export const site: SiteContent = {
  name: 'غيث الخير',
  tagline: 'جمعية خيرية من بيت لاهيا في شمال غزة، تقدّم الإغاثة والتنمية للأسر الأشد حاجة منذ 2023.',
  nav: [
    {
      label: 'من نحن',
      children: [
        { label: 'عن الجمعية', href: '#about' },
        { label: 'رؤيتنا', href: '#vision' },
        { label: 'انضم إلينا', href: '/join' },
      ],
    },
    { label: 'آلية العمل', children: [{ label: 'كيف نعمل؟', href: '/how-it-works' }, ...policies] },
    {
      label: 'أعمالنا',
      expand: true,
      lead: true,
      children: [
        { label: 'الحملات', href: '/campaigns' },
        { label: 'قصص النجاح', href: '/stories' },
        { label: 'القطاعات', href: '/sectors' },
      ],
    },
    {
      label: 'المركز الإعلامي',
      expand: true,
      children: [
        { label: 'الأخبار', href: '/news' },
        { label: 'الفيديوهات', href: '/videos' },
      ],
    },
    { label: 'تواصل معنا', href: '/contact' },
  ],
  legal: policies,
  donateHref: '/campaigns', // pick a campaign first
  contact: {
    title: 'هل لديك سؤال؟',
    accent: 'نحن هنا لنسمعك',
    phone: '+970594401316',
    whatsapp: 'https://wa.me/970594401316',
    email: 'contact@gaythalkhayre.org',
    address: 'فلسطين، قطاع غزة، شمال غزة، بيت لاهيا',
    hours: 'من 8 صباحًا حتى 4 مساءً بتوقيت غزة',
  },
  socials: [
    { id: 'whatsapp', label: 'واتساب', href: 'https://wa.me/970594401316' },
    { id: 'instagram', label: 'إنستغرام', href: 'https://www.instagram.com/gaythalkhayre' },
    { id: 'x', label: 'إكس', href: 'https://x.com/gaythalkhayre' },
    { id: 'tiktok', label: 'تيك توك', href: 'https://www.tiktok.com/@ghayth.alkhayre' },
    { id: 'facebook', label: 'فيسبوك', href: 'https://www.facebook.com/p/Gayth-Alkhayre-%D8%BA%D9%8A%D8%AB-%D8%A7%D9%84%D8%AE%D9%8A%D8%B1-61575846037510/' },
    { id: 'telegram', label: 'تيليجرام', href: 'https://t.me/+axn7CbpqXDA4OWQy' },
  ],
}
