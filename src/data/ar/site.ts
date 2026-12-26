import type { SiteContent } from '@/types/content'

// Site content, Arabic. Contact details and social links join it when the organization sends them.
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
}
