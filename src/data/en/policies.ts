import type { Policy } from '@/types/content'

// Policy pages, English. Drafts of the earlier project: the organization's legal review comes before launch.
// To add a policy: add it here and in ar/policies.ts, and link it from site.ts.
export const policies: Policy[] = [
  {
    slug: 'refund',
    title: 'Refund policy',
    summary: 'When your contribution can be refunded and how to ask for it.',
    updated: '2026-12-18',
    sections: [
      {
        heading: 'General principle',
        paragraphs: [
          'Contributions are given freely to support charity campaigns, and are used for the campaign you chose. Even so, we review every refund request seriously and fairly.',
        ],
      },
      {
        heading: 'When we refund',
        paragraphs: [
          'You can ask for a refund if:',
          'the amount was charged twice for one payment, a technical error happened during payment, or you entered a different amount than you meant, provided the request reaches us within 14 days of the payment.',
        ],
      },
      {
        heading: 'How to ask',
        paragraphs: ['Write to us by email or WhatsApp, and include the payment reference and the email you paid with.'],
      },
      {
        heading: 'Processing',
        paragraphs: ['The amount returns by the same method you paid with. How long it takes to reach your account depends on your bank or payment provider.'],
      },
      {
        heading: 'What is not refunded',
        paragraphs: [
          'An amount already spent on the campaign and delivered to beneficiaries cannot be refunded. For monthly contributions, you can stop renewal at any time, which does not cover what was paid before you stopped.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    summary: 'How we collect, use and protect your data when you visit the site or support a campaign.',
    updated: '2026-12-18',
    sections: [
      {
        heading: 'Scope',
        paragraphs: [
          'This policy explains how the Humanitarian Impact Organization collects, uses and protects your personal data when you visit the site, contact us or support a campaign.',
        ],
      },
      {
        heading: 'Data we collect',
        paragraphs: [
          'Contact data: name, email, phone number and country.',
          'Contribution data: amount, currency, date, the campaign chosen and the payment reference.',
          'Technical data: browser and device type, connection address, and the cookies the site needs to work.',
        ],
      },
      {
        heading: 'How we use your data',
        paragraphs: [
          'We use it to complete your contribution and send the receipt, answer your questions, improve the site and meet legal duties. We do not sell your data to anyone.',
        ],
      },
      {
        heading: 'Sharing',
        paragraphs: [
          'We share the minimum data with the payment provider and the service providers who help us run the site, and for no other purpose. You can hide your name from the public contributors list.',
        ],
      },
      {
        heading: 'Protection and retention',
        paragraphs: ['We take reasonable technical and organizational steps to protect your data, and keep it as long as its purpose or the law requires.'],
      },
      {
        heading: 'Your rights',
        paragraphs: ['You can ask to see, correct or delete your data by writing to the email shown at the foot of the page.'],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms and conditions',
    summary: 'The terms that govern using the site and making contributions.',
    updated: '2026-12-18',
    sections: [
      {
        heading: 'Acceptance',
        paragraphs: ['By using the site or making a contribution you agree to these terms. If you do not agree, please do not use the site.'],
      },
      {
        heading: 'Contributions',
        paragraphs: ['A contribution is voluntary, made in US dollars, with a minimum shown at checkout. It is recorded under the campaign you chose.'],
      },
      {
        heading: 'Use of contributions',
        paragraphs: [
          'A contribution is spent on the campaign you chose. If the campaign is complete or cannot be carried out, contributions may go to a similar campaign in the same field.',
        ],
      },
      {
        heading: 'Acceptable use',
        paragraphs: ['Do not use the site for anything unlawful, try to harm it or its users, or knowingly enter false data.'],
      },
      {
        heading: 'Content',
        paragraphs: [
          'The site text, images and logo belong to the organization and may not be reused without permission, except to share campaigns in order to support them.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: ['We may update these terms from time to time. Continuing to use the site means you accept the updated version.'],
      },
    ],
  },
  {
    slug: 'aml',
    title: 'Anti-money laundering policy',
    summary: 'Our commitment to keep contributions from being used for money laundering or any unlawful activity.',
    updated: '2026-12-18',
    sections: [
      {
        heading: 'Our commitment',
        paragraphs: [
          'The organization is committed to preventing its contributions and accounts from being used for money laundering or to fund any unlawful activity, and to working within the rules that apply.',
        ],
      },
      {
        heading: 'Source of funds',
        paragraphs: [
          'We accept contributions from lawful sources only, and may ask for more information about the contributor or the source of the amount when needed.',
        ],
      },
      {
        heading: 'Monitoring',
        paragraphs: ['We review unusual transactions, and keep the right to suspend or refuse any transaction we suspect breaks this policy.'],
      },
      {
        heading: 'Working with the authorities',
        paragraphs: ['We cooperate with the competent official bodies, and report what the law requires us to report.'],
      },
      {
        heading: 'Record keeping',
        paragraphs: ['We keep contribution records for as long as the law requires, so they can be reviewed when needed.'],
      },
    ],
  },
]
