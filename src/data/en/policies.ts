import type { Policy } from '@/types/content'

// The policies of tasharuky.org, word for word
export const policies: Policy[] = [
  {
    slug: 'privacy',
    title: 'Privacy policy',
    updated: '2026-11-09',
    sections: [
      {
        heading: '1. Scope of the Policy',
        parts: [
          'This policy applies to all supporters, visitors, and users of the website tasharuky.org (the "Website"), operated by Tasharuky For Humanity, the child protection and welfare program of Tasharuky Global Foundation Inc.',
        ],
      },
      {
        heading: '2. Responsible Entity',
        parts: [
          'This website and its programs are operated by Tasharuky Global Foundation Inc., a nonprofit organization registered in the State of Wyoming, United States of America (tax-exempt under Section 501(c)(3)). Tasharuky For Humanity implements its projects directly through its own field team, without relying on third-party implementing partners.',
        ],
      },
      {
        heading: '3. Data We Collect',
        parts: [
          "We collect supporters' basic data (name, email address, contact details, and support history) necessary to process support, issue receipts, and communicate about programs.",
          { title: "Beneficiary Children's Data — Special Provisions" },
          'Since our programs serve beneficiary children, we commit to the following without exception:',
          {
            list: [
              'We do not collect or publish the full name of any beneficiary child in any public or marketing content.',
              'We do not collect or publish any data that identifies the precise geographic location of any child or their community.',
              'Any image or information about a child used in media content is subject to the consent of the parent or legal guardian, and to the full Child Protection Policy.',
              'Any detailed field data about children is retained in encrypted internal records accessible only to the authorized program team, and is not shared with any external party.',
            ],
          },
        ],
      },
      {
        heading: '4. Payment Data',
        parts: [
          'We do not store payment card data on our servers; all payment transactions are processed through licensed payment service providers that comply with banking data security standards (PCI DSS).',
        ],
      },
      {
        heading: '5. Purposes of Data Use',
        parts: [
          'We use the collected data to:',
          {
            list: [
              'Process support and issue receipts.',
              'Communicate regarding project and support status.',
              'Improve the website experience.',
              'Comply with legal and accounting obligations.',
            ],
          },
        ],
      },
      {
        heading: '6. Data Sharing',
        parts: [
          'Beneficiary data is not shared with any third party, and supporter data is not sold or shared for marketing purposes, except for the limited technical data used to measure our ads, described below. A minimum amount of data may be shared with technical service providers (payment, email, hosting) only to the extent necessary to deliver the service, under confidentiality agreements.',
          'Our programs are not implemented through third-party implementing partners; accordingly, project or beneficiary data is not shared with any "external implementing partner" as is common in grant-based models.',
          "To measure the effectiveness of our ad campaigns, we share limited technical data about visits and completed donations with Meta Platforms (Facebook and Instagram): the donation amount and currency, a project reference number, Meta's browser identifiers, and the IP address and browser type. We do not share names, email addresses or phone numbers, nor any information about beneficiaries. This data is sent from the browser and from our servers (Conversions API) and is used only to measure and improve our ads.",
        ],
      },
      {
        heading: '7. International Data Transfer',
        parts: ['Data may be transferred to and processed only in the United States of America, subject to appropriate protective safeguards.'],
      },
      {
        heading: '8. Data Retention',
        parts: [
          'Supporter data is retained for as long as necessary for accounting and legal purposes, and for 7 years from the date of the last transaction. Detailed data about children is deleted or anonymized within 24 months of the end of its operational need.',
        ],
      },
      {
        heading: '9. Cookies & Tracking',
        parts: [
          'The website uses analytics and measurement tools, including Google Analytics and the Meta Pixel, to understand how visitors use the site and to measure ad campaigns. When the cookie banner is enabled, marketing tools do not run and no donation data is sent to Meta until you consent; you can change your choice at any time from the "Cookie settings" link at the bottom of the site. To learn more about how Meta uses data, see Meta\'s Data Policy.',
        ],
      },
      {
        heading: '10. User Rights',
        parts: ['Any supporter has the right to request access to, correction of, or deletion of their data by contacting info@tasharuky.org.'],
      },
      {
        heading: '11. Security',
        parts: ['We apply reasonable technical and organizational measures to protect data from unauthorized access, leakage, or loss.'],
      },
      { heading: '12. Complaints', parts: ['Any privacy-related inquiry or complaint may be submitted via info@tasharuky.org.'] },
      {
        heading: '13. Policy Updates',
        parts: ['This policy may be updated from time to time, and any material update will be published on this page along with the update date.'],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms and conditions',
    updated: '2026-10-23',
    sections: [
      { heading: '1. Scope of Application', parts: ['These Terms govern the use of the website tasharuky.org and all Tasharuky For Humanity programs.'] },
      {
        heading: '2. Nature of the Service',
        parts: [
          "Tasharuky For Humanity is a program specialized in child protection and welfare, which itself launches, manages, implements, and oversees the implementation of all of its projects through its own direct field team. Projects are not implemented through third-party implementing partners or through grants transferred to external parties; every contribution of support is spent directly on the operations of Tasharuky For Humanity's field team.",
        ],
      },
      {
        heading: '3. User Obligations',
        parts: ['The user agrees to provide accurate information and not to use the website for any purpose that violates the law.'],
      },
      {
        heading: '4. Prohibited Uses',
        parts: ['It is prohibited to use the website for fraud, identity impersonation, or any activity that violates applicable law.'],
      },
      {
        heading: '5. Designation and Redirection of Support',
        parts: [
          "A supporter may designate their support to a specific program from the displayed list. If the designated program cannot be carried out (because it is fully funded or has been discontinued), the support will be redirected to the nearest similar program within Tasharuky For Humanity's mission, unless the supporter requests a refund under the Refund Policy.",
        ],
      },
      {
        heading: '6. Intellectual Property',
        parts: ['All content and marks appearing on the website are owned by, or licensed to, Tasharuky Global Foundation Inc.'],
      },
      {
        heading: '7. Limitation of Liability',
        parts: [
          'To the extent permitted by applicable law, Tasharuky Global Foundation Inc., together with its staff, volunteers, and directors, shall bear no liability for any direct, indirect, incidental, or consequential damages arising from the use of this website, reliance on the information it contains, or its unavailability for any reason.',
          'The website and its content are provided "as is," without warranties of any kind, express or implied. Nothing in this clause is intended to exclude or limit any rights that cannot be waived or restricted under applicable law.',
        ],
      },
      { heading: '8. Amendments to the Terms', parts: ['These Terms may be amended, and any material amendment will be published on this page.'] },
      {
        heading: '9. Governing Law',
        parts: ['The laws of the State of Wyoming, United States of America — the state of incorporation of Tasharuky Global Foundation Inc.'],
      },
      { heading: '10. Contact', parts: ['info@tasharuky.org — Tasharuky Global Foundation Inc., 5830 E 2nd St Ste 7000, Casper, WY 82609, USA.'] },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Refund policy',
    updated: '2026-10-23',
    sections: [
      {
        heading: '1. General Principle',
        parts: [
          'Support contributions made to Tasharuky For Humanity are generally final, as they are allocated and spent on an ongoing basis to support child protection and welfare projects.',
        ],
      },
      {
        heading: '2. Cases Eligible for Refund',
        parts: [
          'A support refund request may be considered only in the following cases:',
          {
            list: [
              'A technical error, or support contributed in duplicate by mistake.',
              'An unauthorized payment transaction (unlawful use of the payment method).',
              'An error by the supporter regarding the amount or the program selected, if the request is submitted within 14 days of the support and before the funds have actually been spent on the program.',
              'Full cancellation of a program before its implementation begins.',
            ],
          },
        ],
      },
      {
        heading: '3. How to Submit a Request',
        parts: ['Refund requests are submitted via info@tasharuky.org, stating the details of the support contribution.'],
      },
      {
        heading: '4. Timeline',
        parts: [
          'Requests are responded to within 3 business days, and approved refunds are processed within 10 business days back to the original payment method.',
        ],
      },
      {
        heading: '5. Cases Not Eligible for Refund',
        parts: ['Support that has already been spent on ongoing field implementation (team salaries, program purchases, etc.) is not refundable.'],
      },
      {
        heading: '6. Recurring Support (Monthly Subscription)',
        parts: [
          'A supporter may cancel their recurring monthly support at any time for future payments; cancellation does not cover payments that have already been processed.',
        ],
      },
      {
        heading: '7. Partial Refund',
        parts: [
          'If part of the support has already been disbursed toward ongoing field implementation and the remainder cannot be disbursed (due to a partial cancellation of the program or its suspension before completion), only the undisbursed portion of the support may be refunded, following reconciliation against internal disbursement records.',
        ],
      },
      {
        heading: '8. No Deduction of Fees',
        parts: [
          'Tasharuky For Humanity does not deduct any additional fees from the refunded amount. If the payment service provider itself imposes non-refundable processing fees on the original payment transaction, only those fees may be deducted from the refunded amount, and this will be clearly disclosed to the supporter when the request is processed.',
        ],
      },
      {
        heading: '9. Disputes',
        parts: [
          'We encourage the supporter to contact us directly to resolve any dispute before resorting to a payment chargeback with the bank or payment provider.',
        ],
      },
    ],
  },
]
