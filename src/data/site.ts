import type { SiteContent } from '@/types/content'

// Site content: nav, contact, socials
export const site: SiteContent = {
  name: 'غيث الخير',
  nav: [
    { label: 'مشاريعنا', href: '#projects' },
    { label: 'من الميدان', href: '#field' },
    { label: 'من نحن', href: '#about' },
    { label: 'تواصل معنا', href: '#contact' },
  ],
  donateHref: '#donate', // TODO: payment page
  contact: {
    phone: '+970594401316',
    whatsapp: 'https://wa.me/970594401316',
    email: 'contact@gaythalkhayre.org',
    address: 'فلسطين، قطاع غزة، شمال غزة، بيت لاهيا',
    hours: '08:00–16:00 (GMT+2)',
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
