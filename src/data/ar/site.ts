import type { SiteContent } from '@/types/content'

// Site content, Arabic: nav, contact, socials
export const site: SiteContent = {
  name: 'غيث الخير',
  tagline: 'جمعية خيرية من بيت لاهيا في شمال غزة، تقدّم الإغاثة والتنمية للأسر الأشد حاجة منذ 2023.',
  nav: [
    { label: 'الحملات', href: '#campaigns' },
    { label: 'من الميدان', href: '#field' },
    { label: 'من نحن', href: '#about' },
    { label: 'تواصل معنا', href: '#contact' },
  ],
  donateHref: '#campaigns', // pick a campaign, then pay on the giving platform
  giving: 'https://ghaithalkhair.ensany.com', // giving platform: campaigns and payment
  contact: {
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
