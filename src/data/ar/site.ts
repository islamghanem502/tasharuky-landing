import type { NavLink, SiteContent } from '@/types/content'

// Policy links, for the menu and the footer
const policies: NavLink[] = [
  { label: 'سياسة استرداد المساهمات', href: '/policies/refund' },
  { label: 'سياسة الخصوصية', href: '/policies/privacy' },
  { label: 'الشروط والأحكام', href: '/policies/terms' },
  { label: 'سياسة مكافحة غسل الأموال', href: '/policies/aml' },
]

// Site content, Arabic: menu, footer and contact details
export const site: SiteContent = {
  name: 'منظمة أثر الإنسانية',
  slogan: { lead: 'أَثَرٌ..', rest: 'مِنَ الإِحْسَانِ إِلَى الإِنْسَانِ' },
  nav: [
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
      label: 'أعمالنا',
      expand: true,
      flat: true,
      children: [
        { label: 'الحملات', href: '/campaigns' },
        { label: 'مجالات عملنا', href: '/sectors' },
        { label: 'قصص النجاح', href: '/stories' },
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
  give: { label: 'اترك أثرك', short: 'اترك أثرك', href: '/campaigns' },
  // TODO: placeholders from here down, replace with the organization's details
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
