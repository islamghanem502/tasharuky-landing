import type { PagesContent } from '@/types/content'

export const pages: PagesContent = {
  // Promises from the policies of tasharuky.org
  about: {
    title: 'About Tasharuky',
    text: 'We carry your gift to the people who need it, and show you what it did.',
    promises: {
      title: 'What we promise',
      list: [
        { title: 'We do the work ourselves', text: 'Our own field team carries out every campaign, with no partners or middlemen.' },
        { title: 'We protect children', text: "We never publish a child's full name or location, and share no photo without a guardian's consent." },
        { title: 'We protect your data', text: 'Licensed providers handle payments. We never store card details or sell your data.' },
        { title: 'We show what arrived', text: 'You get a receipt for your gift, and we publish a report after every campaign.' },
      ],
    },
  },
  contact: {
    title: 'Contact us',
    text: 'A question about a campaign or your gift? Write to us and we will answer.',
    email: 'Email',
    write: 'Write to us',
    address: 'Address',
    follow: 'Follow us',
  },
  thanks: {
    title: 'Thank you. Their Eid starts with you.',
    text: 'We received your gift, and your receipt is on its way to your inbox. After the campaign we publish a report of what it achieved.',
    share: 'Invite someone',
    shareText: 'Give a child in Gaza their Eid this year',
    more: { label: 'Eid campaigns', href: '/#campaigns' },
  },
  notFound: {
    title: 'This page does not exist',
    text: 'The link may have changed. The Eid campaigns are still waiting for you.',
    more: { label: 'Eid campaigns', href: '/#campaigns' },
  },
}
