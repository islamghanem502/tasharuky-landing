import type { JoinPage } from '@/types/content'

// Join page, English. Draft text: the organization should confirm what it can offer.
export const joinPage: JoinPage = {
  lead: 'Join us',
  title: 'Be part of',
  accent: 'the impact',
  text: 'However you like to give, there is a place for you here. Pick what suits you and we will get in touch.',
  ways: [
    {
      id: 'volunteer',
      title: 'Volunteer with us',
      text: 'Give your time and skills to field, media or administrative work.',
      action: 'Register your interest',
      topic: 'volunteer',
    },
    {
      id: 'share',
      title: 'Spread the campaigns',
      text: 'Share our campaigns with family and friends. One share can bring good to a family.',
      action: 'Pick a campaign',
    },
    {
      id: 'partner',
      title: 'Partnerships',
      text: 'For organizations, companies and initiatives that want to work with us on a project or campaign.',
      action: 'Start the conversation',
      topic: 'partner',
    },
  ],
  stepsTitle: 'How does it start?',
  steps: [
    {
      title: 'Send your message',
      text: 'Tell us who you are and what you would like to offer.',
    },
    {
      title: 'We get in touch',
      text: 'The team replies to your email or WhatsApp.',
    },
    {
      title: 'We start together',
      text: 'We agree on the right role and begin.',
    },
  ],
}
