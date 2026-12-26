import type { NavLink, SiteContent } from '@/types/content'

// Policy pages: in the drop-down and the footer. Text lives in policies.ts.
const policies: NavLink[] = [
  { label: 'سياسة استرداد المساهمات', href: '/policies/refund' },
  { label: 'سياسة الخصوصية', href: '/policies/privacy' },
  { label: 'الشروط والأحكام', href: '/policies/terms' },
  { label: 'سياسة مكافحة غسل الأموال', href: '/policies/aml' },
]

// Site content, Arabic
export const site: SiteContent = {
  name: 'منظمة أثر الإنسانية',
  slogan: { lead: 'أَثَرٌ..', rest: 'مِنَ الإِحْسَانِ إِلَى الإِنْسَانِ' },
  nav: [
    {
      label: 'أعمالنا',
      expand: true,
      lead: true,
      children: [
        { label: 'الحملات', href: '/campaigns' },
        { label: 'قصص النجاح', href: '/stories' },
        { label: 'مجالات عملنا', href: '/sectors' },
      ],
    },
    {
      label: 'من نحن',
      children: [
        { label: 'عن المنظمة', href: '#about' },
        { label: 'وعدنا لك', href: '#promise' },
        { label: 'انضم إلينا', href: '/join' },
      ],
    },
    { label: 'آلية العمل', children: [{ label: 'كيف نعمل؟', href: '/how-it-works' }, ...policies] },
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
  give: { label: 'اترك أثرك', short: 'اترك أثرك', href: '/campaigns' }, // pick a campaign first
  // TODO: everything below is a stand-in to try the footer. The zeros, the example address and the links that stay on the
  // footer are on purpose, so nobody is reached by mistake: replace them all with the organization's own before launch
  tagline: 'منظمة إنسانية غير ربحية، تصل بالعون إلى من يحتاجه، وتضع كرامته قبل كل شيء.',
  policies,
  contact: {
    whatsapp: { label: 'راسلنا على واتساب', href: '#contact' },
    phone: { label: '+00 000 000 0000', href: '#contact' },
    email: { label: 'info@athar.example', href: '#contact' },
    address: 'شارع الإنسانية، مبنى 12، المدينة، الدولة',
    hours: 'الأحد إلى الخميس، 9 ص إلى 5 م',
    registration: 'رقم التسجيل: 000000',
  },
  socials: [
    { id: 'facebook', label: 'فيسبوك', href: '#contact' },
    { id: 'instagram', label: 'إنستغرام', href: '#contact' },
    { id: 'x', label: 'إكس', href: '#contact' },
    { id: 'youtube', label: 'يوتيوب', href: '#contact' },
  ],
}
