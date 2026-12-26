import type { SiteContent } from '@/types/content'

// Site content, Arabic
export const site: SiteContent = {
  name: 'منظمة أثر الإنسانية',
  slogan: { lead: 'أَثَرٌ..', rest: 'مِنَ الإِحْسَانِ إِلَى الإِنْسَانِ' },
  nav: [
    { label: 'حملاتنا', href: '#campaigns' },
    { label: 'من نحن', href: '#about' },
    { label: 'مجالاتنا', href: '#fields' },
    { label: 'قيمنا', href: '#values' },
    { label: 'رحلة الأثر', href: '#journey' },
  ],
  give: { label: 'اترك أثرك', href: '#campaigns' },
  // TODO: everything below is a stand-in to try the footer. The zeros, the example address and the links that stay on the
  // footer are on purpose, so nobody is reached by mistake: replace them all with the organization's own before launch
  tagline: 'منظمة إنسانية غير ربحية، تصل بالعون إلى من يحتاجه، وتضع كرامته قبل كل شيء.',
  policies: [
    { label: 'سياسة الخصوصية', href: '#contact' },
    { label: 'الشروط والأحكام', href: '#contact' },
    { label: 'سياسة استرداد المساهمات', href: '#contact' },
    { label: 'سياسة حماية المستفيدين', href: '#contact' },
  ],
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
