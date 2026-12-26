import type { SiteContent } from '@/types/content'

// Site content, English. The slogan is our translation: to confirm with the organization.
export const site: SiteContent = {
  name: 'Humanitarian Impact Organization',
  slogan: { lead: 'Impact..', rest: 'from kindness to humankind' },
  nav: [
    { label: 'Campaigns', href: '#campaigns' },
    { label: 'Who we are', href: '#about' },
    { label: 'What we do', href: '#fields' },
    { label: 'Our values', href: '#values' },
    { label: 'The journey', href: '#journey' },
  ],
  give: { label: 'Give now', href: '#campaigns' },
  // TODO: everything below is a stand-in to try the footer. The zeros, the example address and the links that stay on the
  // footer are on purpose, so nobody is reached by mistake: replace them all with the organization's own before launch
  tagline: 'A non-profit humanitarian organization that brings help to those who need it and puts their dignity first.',
  policies: [
    { label: 'Privacy policy', href: '#contact' },
    { label: 'Terms and conditions', href: '#contact' },
    { label: 'Refund policy', href: '#contact' },
    { label: 'Safeguarding policy', href: '#contact' },
  ],
  contact: {
    whatsapp: { label: 'Message us on WhatsApp', href: '#contact' },
    phone: { label: '+00 000 000 0000', href: '#contact' },
    email: { label: 'info@athar.example', href: '#contact' },
    address: '12 Humanity Street, City, Country',
    hours: 'Sunday to Thursday, 9 am to 5 pm',
    registration: 'Registration number: 000000',
  },
  socials: [
    { id: 'facebook', label: 'Facebook', href: '#contact' },
    { id: 'instagram', label: 'Instagram', href: '#contact' },
    { id: 'x', label: 'X', href: '#contact' },
    { id: 'youtube', label: 'YouTube', href: '#contact' },
  ],
}
