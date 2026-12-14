import type { SiteContent } from '@/types/content'

// Site content, English. Links match ar/site.ts.
export const site: SiteContent = {
  name: 'Gayth Alkhayre',
  tagline: 'A charity from Beit Lahia, North Gaza, bringing relief and development to the families most in need since 2023.',
  nav: [
    { label: 'Campaigns', href: '#campaigns' },
    { label: 'From the field', href: '#field' },
    { label: 'About us', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  donateHref: '#campaigns', // pick a campaign, then pay on the giving platform
  giving: 'https://ghaithalkhair.ensany.com', // giving platform: campaigns and payment
  contact: {
    phone: '+970594401316',
    whatsapp: 'https://wa.me/970594401316',
    email: 'contact@gaythalkhayre.org',
    address: 'Beit Lahia, North Gaza, Gaza Strip, Palestine',
    hours: '8 AM – 4 PM, Gaza time',
  },
  socials: [
    { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/970594401316' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/gaythalkhayre' },
    { id: 'x', label: 'X', href: 'https://x.com/gaythalkhayre' },
    { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@ghayth.alkhayre' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/p/Gayth-Alkhayre-%D8%BA%D9%8A%D8%AB-%D8%A7%D9%84%D8%AE%D9%8A%D8%B1-61575846037510/' },
    { id: 'telegram', label: 'Telegram', href: 'https://t.me/+axn7CbpqXDA4OWQy' },
  ],
}
